import { FRAMEWORK_STRUCTURES, getStructureById, requireStructureByKey } from "../index";

/**
 * Bank of Ghana CISD 2026 AI controls: the 65 Interscope handbook records
 * (BOG-AI-001 to 065), split into 52 per use case (id 31) and 13 for the
 * institution (id 32).
 */
const INSTITUTION_IDS = [
  "012",
  "018",
  "019",
  "020",
  "022",
  "027",
  "028",
  "058",
  "059",
  "060",
  "061",
  "062",
  "063",
];

const controlIds = (frameworkId: number): string[] =>
  getStructureById(frameworkId)!.seed.structure.flatMap((g) =>
    (g.items ?? []).map((it) => it.title.slice("BOG-AI-".length, "BOG-AI-".length + 3)),
  );

describe("BoG CISD 2026 AI structures", () => {
  it.each([
    [31, "bog-cisd-ai-system", "BoG CISD 2026 AI controls (use case)", false],
    [32, "bog-cisd-ai-institution", "BoG CISD 2026 AI controls (institution)", true],
  ])("registers framework %i as %s", (id, key, name, organizational) => {
    const fw = getStructureById(id as number)!;
    expect(fw.key).toBe(key);
    expect(requireStructureByKey(key as string)).toBe(fw);
    expect(fw.seed.name).toBe(name);
    expect(fw.seed.version).toBe("2026");
    expect(fw.seed.is_organizational).toBe(organizational);
    expect(fw.seed.hierarchy.type).toBe("two_level");
    expect(fw.tables.l3_struct).toBeUndefined();
  });

  it("keeps ids and table names unique across the registry", () => {
    const ids = FRAMEWORK_STRUCTURES.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    const tables = FRAMEWORK_STRUCTURES.flatMap((f) => Object.values(f.tables).filter(Boolean));
    expect(new Set(tables).size).toBe(tables.length);
  });

  it("holds all 65 handbook controls once: 52 per use case, 13 for the institution", () => {
    const system = controlIds(31);
    const institution = controlIds(32);
    expect(system).toHaveLength(52);
    expect(institution).toHaveLength(13);
    expect([...institution].sort()).toEqual(INSTITUTION_IDS);
    const all = [...system, ...institution].sort();
    expect(all).toEqual(Array.from({ length: 65 }, (_, i) => String(i + 1).padStart(3, "0")));
  });

  it("groups the use case controls into the 14 product book menus", () => {
    const fw = getStructureById(31)!;
    expect(fw.seed.structure.map((g) => [g.title, g.items?.length])).toEqual([
      ["Governance hub", 2],
      ["Policies", 1],
      ["Training and awareness", 1],
      ["AI inventory", 4],
      ["Approvals", 3],
      ["Third-party AI", 11],
      ["Data and privacy", 4],
      ["Risk tiering and register", 2],
      ["Validation and testing", 9],
      ["Monitoring and logging", 3],
      ["Security and resilience", 4],
      ["Fairness and customer outcomes", 4],
      ["Incidents", 3],
      ["Reports", 1],
    ]);
  });

  it.each([31, 32])("gives every control in %i a clause, NIST mapping and guidance", (id) => {
    const fw = getStructureById(id)!;
    fw.seed.structure.forEach((g, gi) => {
      expect(g.order_no).toBe(gi + 1);
      expect(g.description).toMatch(/CISD/);
      g.items?.forEach((it, ii) => {
        expect(it.order_no).toBe(ii + 1);
        expect(it.title).toMatch(/^BOG-AI-\d{3} \S/);
        expect(it.description).toMatch(/CISD 2026 \S+/);
        expect(it.description).toMatch(/NIST AI RMF: (GV|MP|MS|MG)-\d\.\d/);
        expect(it.summary).toMatch(/^CISD 2026 /);
        expect(it.questions!.length).toBeGreaterThanOrEqual(4);
        expect(it.questions!.length).toBeLessThanOrEqual(6);
        expect(it.evidence_examples!.length).toBeGreaterThanOrEqual(1);
        expect(it.evidence_examples!.length).toBeLessThanOrEqual(5);
      });
    });
  });
});
