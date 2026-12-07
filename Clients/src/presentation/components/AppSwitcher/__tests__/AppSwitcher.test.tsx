import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../../../test/renderWithProviders";
import AppSwitcher from "../index";
import { AppModule } from "../../../../application/redux/ui/uiSlice";

describe("AppSwitcher", () => {
  const defaultProps = {
    activeModule: "main" as AppModule,
    onModuleChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders governance and shadow AI, the modules this deployment keeps", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} />);

    expect(screen.getByLabelText("Governance")).toBeInTheDocument();
    expect(screen.getByLabelText("Shadow AI")).toBeInTheDocument();
  });

  it("hides the modules switched off in featureFlags", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} />);

    expect(screen.queryByLabelText("LLM Evals")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("AI Detection")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("AI Gateway")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("AI Trust Index")).not.toBeInTheDocument();
  });

  it("does not render super admin button by default", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} />);

    expect(screen.queryByLabelText("Super Admin")).not.toBeInTheDocument();
  });

  it("renders super admin button when isSuperAdmin is true", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} isSuperAdmin={true} />);

    expect(screen.getByLabelText("Super Admin")).toBeInTheDocument();
  });

  it("calls onModuleChange when a module button is clicked", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} />);

    fireEvent.click(screen.getByLabelText("Shadow AI"));
    expect(defaultProps.onModuleChange).toHaveBeenCalledWith("shadow-ai");
  });

  it("marks the active module button with the active class", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} activeModule="shadow-ai" />);

    const shadowButton = screen.getByLabelText("Shadow AI");
    expect(shadowButton).toHaveClass("active");
  });

  it("calls onModuleChange with super-admin when super admin button is clicked", () => {
    renderWithProviders(<AppSwitcher {...defaultProps} isSuperAdmin={true} />);

    fireEvent.click(screen.getByLabelText("Super Admin"));
    expect(defaultProps.onModuleChange).toHaveBeenCalledWith("super-admin");
  });
});
