import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useCallback } from "react";
import { Framework } from "../../domain/types/Framework";
import { getAllFrameworks } from "../repository/entity.repository";
import { HIDDEN_FRAMEWORK_IDS } from "../config/featureFlags";

/**
 * Drops the frameworks this deployment hides (HIDDEN_FRAMEWORK_IDS), unless
 * one is already attached to the project in view, so existing data stays
 * reachable while pickers no longer offer it.
 */
export const withoutHiddenFrameworks = (
  frameworks: Framework[],
  attachedIds: readonly number[],
  hiddenIds: readonly number[] = HIDDEN_FRAMEWORK_IDS,
): Framework[] => {
  if (hiddenIds.length === 0) return frameworks;
  return frameworks.filter((fw) => {
    const id = Number(fw.id);
    return !hiddenIds.includes(id) || attachedIds.includes(id);
  });
};

interface UseFrameworksResult {
  allFrameworks: Framework[];
  filteredFrameworks: Framework[];
  projectFrameworksMap: Map<number, number>;
  loading: boolean;
  error: string | null;
  refreshAllFrameworks: () => Promise<void>;
  refreshFilteredFrameworks: () => Promise<void>;
}

const useFrameworks = ({ listOfFrameworks }: { listOfFrameworks: any[] }): UseFrameworksResult => {
  const queryClient = useQueryClient();

  // Fetch all frameworks using TanStack Query
  const {
    data: fetchedFrameworks = [],
    isLoading: loading,
    error: queryError,
    refetch: refetchAllFrameworks,
  } = useQuery({
    queryKey: ["frameworks", "all"],
    queryFn: async () => {
      const response = await getAllFrameworks();
      if (response?.data) {
        return response.data;
      } else {
        throw new Error("Invalid response format");
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  const allFrameworks = useMemo(
    () =>
      withoutHiddenFrameworks(
        fetchedFrameworks,
        listOfFrameworks.map((f: any) => Number(f.framework_id)),
      ),
    [fetchedFrameworks, listOfFrameworks],
  );

  // Memoized computation of filtered frameworks and project frameworks map
  const { filteredFrameworks, projectFrameworksMap } = useMemo(() => {
    const _projectFrameworksMap = new Map<number, number>();
    let _filteredFrameworks: Framework[] = [];

    if (allFrameworks.length > 0 && listOfFrameworks.length > 0) {
      const frameworkIds = listOfFrameworks.map((f: any) => {
        _projectFrameworksMap.set(Number(f.framework_id), Number(f.project_framework_id));
        return Number(f.framework_id);
      });

      _filteredFrameworks = allFrameworks.filter((fw: Framework) =>
        frameworkIds.includes(Number(fw.id)),
      );
    }

    return {
      filteredFrameworks: _filteredFrameworks,
      projectFrameworksMap: _projectFrameworksMap,
    };
  }, [allFrameworks, listOfFrameworks]);

  // Refresh all frameworks
  const refreshAllFrameworks = useCallback(async () => {
    await refetchAllFrameworks();
  }, [refetchAllFrameworks]);

  // Refresh filtered frameworks (invalidate and refetch)
  const refreshFilteredFrameworks = useCallback(async () => {
    queryClient.invalidateQueries({ queryKey: ["frameworks", "all"] });
  }, [queryClient]);

  // Convert error to string
  const error = queryError
    ? queryError instanceof Error
      ? queryError.message
      : "Failed to fetch frameworks"
    : null;

  return {
    allFrameworks,
    filteredFrameworks,
    projectFrameworksMap,
    loading,
    error,
    refreshAllFrameworks,
    refreshFilteredFrameworks,
  };
};

export default useFrameworks;
