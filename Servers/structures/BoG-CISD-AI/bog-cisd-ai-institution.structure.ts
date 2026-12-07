import type { FrameworkStructure } from "../types";

/**
 * Bank of Ghana Cyber and Information Security Directive (CISD, March 2026),
 * AI and ML requirements, as mapped by the Interscope CISD 2026 control
 * handbook (draft 1.0, 4 December 2026, records BOG-AI-001 to BOG-AI-065).
 *
 * The CISD AI controls are split across two bundled frameworks:
 * - id 31, "BoG CISD 2026 AI controls (use case)": the 52 controls a bank assesses
 *   per AI system, attached to each use case.
 * - id 32, "BoG CISD 2026 AI controls (institution)": the 13 institution-level controls (handbook status
 *   "institution-level"), attached to the organizational project.
 *
 * Each item carries the handbook's plain-English reading and the CISD
 * clause in its description, the directive text in its summary, the
 * handbook's control activity, applicability, accountable role, POA&M
 * guidance and assessment limit as key questions, and the evidence to
 * request. The NIST AI RMF 1.0 subcategories in each description come from
 * the Interscope product book crosswalk. The directive is the final
 * authority: where the handbook and the directive differ, the directive
 * wins (see the product book, source issues F-1 to F-9).
 *
 * Generated from the handbook; edit the text here and bump textRevision.
 */
export const bogCisdAiInstitutionStructure: FrameworkStructure = {
  id: 32,
  key: "bog-cisd-ai-institution",
  framework_type: "bog_cisd_ai_institution",
  displayName: "BoG CISD 2026 AI controls (institution)",
  tables: {
    l1_struct: "bog_cisd_ai_inst_groups_struct",
    l2_struct: "bog_cisd_ai_inst_controls_struct",
    l2_impl: "bog_cisd_ai_inst_controls",
    l2_risks: "bog_cisd_ai_inst_controls__risks",
  },
  cols: {
    l2_struct_parent: "group_id",
    l2_impl_meta: "control_meta_id",
    l2_risks_impl: "control_id",
  },
  entity_types: {
    l2_impl: "control",
  },
  source_labels: {
    control: "CISD AI institution controls",
  },
  seed: {
    name: "BoG CISD 2026 AI controls (institution)",
    description:
      "Bank of Ghana CISD 2026 AI and ML requirements met once by the institution: 13 Board, committee, framework, risk and training controls from the Interscope handbook, with clause references and NIST AI RMF mappings.",
    version: "2026",
    is_organizational: true,
    hierarchy: {
      type: "two_level",
      level1_name: "Menu",
      level2_name: "Control",
    },
    structure: [
      {
        title: "Governance hub",
        description:
          "Board and committee oversight, governance capability and the institution's AI governance framework. CISD 100(3), 100(10), 114(1), 114(3), Annexure E 2(b) and 2(c).",
        order_no: 1,
        items: [
          {
            title: "BOG-AI-012 AI/ML oversight committee",
            description:
              "An AI/ML Oversight Committee must exist, or the role is given to the existing cyber and information security committee. It reviews model risk, ethics and fairness, change control, performance monitoring and decision logging. CISD 2026 100(3). Obligation: mandatory. NIST AI RMF: GV-2.1, GV-2.3, GV-1.5. Interscope assessment: institution level.",
            order_no: 1,
            summary:
              "CISD 2026 100(3): 3. The RFIs must establish an AI/ML Oversight Committee (or designate it within the existing Cyber & Information Security Risk Committee) whose mandate includes the review of (see also Annexure E): a. Model risk assessments, including adversarial and robustness testing; b. Ethical and fairness assessments; c. Model change control, retraining schedules, versioning, and rollback procedures; d. Monitoring of model performance, drift, degradation, and anomaly detection; and e. Auditing and logging of model decisions and rationale, to enable post hoc review and regulatory scrutiny.",
            questions: [
              "Control activity: Confirm committee exists with written terms of reference. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? Board / CRO / Standing.",
              "Is this gap present? Existing committee charter does not cover model risk or change oversight. If so: Assign oversight duties explicitly and establish a documented review agenda.",
              "Assessment limit: Overlaps Annexure E 2(a) 'AI Governance Committee'. Same body or two? Not stated.",
            ],
            evidence_examples: [
              "Terms of reference",
              "Minutes",
              "Closure proof for a gap: Approved charter and meeting records covering mandated topics",
            ],
          },
          {
            title: "BOG-AI-019 AI governance capability",
            description:
              "The RFI must have the skills, training and awareness for AI/ML governance, security, interpretability and audit. CISD 2026 100(10). Obligation: mandatory. NIST AI RMF: GV-2.2. Interscope assessment: institution level.",
            order_no: 2,
            summary:
              "CISD 2026 100(10): 10. The RFI shall ensure that the institution has the appropriate skills, training and awareness for AI/ML governance, security, interpretability and audit.",
            questions: [
              "Control activity: Confirm capability plan. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? HR; CRO / Annual (assumed)",
              "Is this gap present? No capability plan for model governance and interpretability. If so: Assess skills gaps and assign training and resources for governance, security, interpretability and audit.",
              "Assessment limit: Frequency not stated.",
            ],
            evidence_examples: [
              "Skills assessment",
              "Training plan",
              "Closure proof for a gap: Approved skills plan and evidence of training or staffing",
            ],
          },
          {
            title: "BOG-AI-020 Comprehensive AI governance framework",
            description:
              "Institutions need an AI framework covering nine areas, (a) to (i), mirroring Annexure E. CISD 2026 114(1). Obligation: mandatory. NIST AI RMF: GV-1.2, GV-1.4. Interscope assessment: institution level.",
            order_no: 3,
            summary:
              "CISD 2026 114(1): 1. An RFI shall establish, implement, and maintain a comprehensive AI/ML Governance and Control Framework that addresses, at a minimum, the areas of: a. Governance, Accountability, and Oversight; b. AI/ML Risk Management; c. Data Management for AI/ML; d. Model Lifecycle Management, including validation and testing; e. Security Hardening and Robustness; f. Third-Party and Vendor Risk Management for AI/ML; g. Interpretability, Explainability, and Auditability; h. Operational Resilience and Contingency Planning; and i. Ethics, Fairness, and Regulatory Compliance.",
            questions: [
              "Control activity: Confirm framework covers all nine areas. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? CRO / Annual review (assumed)",
              "Is this gap present? AI policy addresses privacy but omits lifecycle testing or resilience. If so: Map the governance framework to all nine areas in 114(1) and close documented gaps.",
              "Assessment limit: Only two of nine list items quoted.",
            ],
            evidence_examples: [
              "AI governance framework document",
              "Closure proof for a gap: Approved framework and nine-area crosswalk",
            ],
          },
          {
            title: "BOG-AI-022 Board and management capability",
            description:
              "Board and Senior Management are accountable for AI/ML oversight skills. CISD 2026 114(3). Obligation: mandatory. NIST AI RMF: GV-2.2, GV-2.3. Interscope assessment: institution level.",
            order_no: 4,
            summary:
              "CISD 2026 114(3): 3. The Board and Senior Management shall ensure that the institution possesses the necessary skills, expertise, and resources to understand, govern, and oversee the AI/ML systems it deploys.",
            questions: [
              "Control activity: Confirm skills ownership at board level. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? Board / Annual (assumed)",
              "Is this gap present? Board lacks access to expertise necessary for AI oversight. If so: Assess oversight capability and provide training, expertise and resources.",
              "Assessment limit: Overlaps 100(10).",
            ],
            evidence_examples: [
              "Board skills matrix",
              "Training",
              "Closure proof for a gap: Board skills assessment and resourcing evidence",
            ],
          },
          {
            title: "BOG-AI-027 Lifecycle roles and responsibilities",
            description:
              "Defined AI/ML roles and responsibilities. CISD 2026 Annexure E 2(b). Obligation: mandatory. NIST AI RMF: GV-2.1, GV-3.2. Interscope assessment: institution level.",
            order_no: 5,
            summary:
              "CISD 2026 Annexure E 2(b): b. Roles and Responsibilities: The RFI shall clearly define and document the roles and responsibilities for all parties involved in the AI/ML lifecycle, including model developers, data scientists, risk managers, the CISO, the DPO, and internal audit.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? CRO / Per risk cycle.",
              "Is this gap present? Model developer and accountable risk owner are not clearly distinguished. If so: Document responsibility across the lifecycle, including developers, data scientists, risk managers, CISO, DPO and internal audit.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "RACI / role descriptions",
              "Closure proof for a gap: Approved roles matrix and role assignments",
            ],
          },
          {
            title: "BOG-AI-028 Board-level oversight",
            description:
              "Board oversight with reporting at least annually. CISD 2026 Annexure E 2(c). Obligation: mandatory. NIST AI RMF: GV-2.3, GV-1.5. Interscope assessment: institution level.",
            order_no: 6,
            summary:
              "CISD 2026 Annexure E 2(c): c. Board-Level Oversight: The Board of Directors (or its designated Committee) shall receive and review regular reports on the performance, risks, and incidents related to the institution’s AI/ML systems at least annually.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? Board / Per risk cycle.",
              "Is this gap present? No evidence that the Board reviews AI performance, risks and incidents. If so: Establish reporting and review arrangements, considering the separate quarterly requirement in 100(9).",
              "Assessment limit: CONFLICT with 100(9) quarterly. See F-03.",
            ],
            evidence_examples: [
              "Board minutes",
              "Closure proof for a gap: Dated Board or designated committee reports and minutes",
            ],
          },
        ],
      },
      {
        title: "Risk management",
        description:
          "AI and ML as a category in the institutional risk management process. CISD 16(2).",
        order_no: 2,
        items: [
          {
            title: "BOG-AI-058 Institutional emerging technology risk",
            description:
              "The institution's risk management process must include AI and ML among its risk categories. CISD 2026 16(2). Obligation: mandatory. NIST AI RMF: GV-1.3, MP-1.5. Interscope assessment: institution level.",
            order_no: 1,
            summary:
              "CISD 2026 16(2): 2. The RFI, in its institutional risk management process, shall include emerging technologies such as Artificial Intelligence (AI) and Machine Learning (ML) among all categories of risks.",
            questions: [
              "Control activity: Institutional risk management. Has it been done and recorded?",
              "Does it apply here? Institution-level (outside prototype scope): not assessed.",
              "Who is accountable, and when? Board / Senior Management / Risk Management Committee / Ongoing.",
              "Is this gap present? Institutional risk categories omit AI and ML. If so: Include AI/ML within the institutional risk management process and align risk reporting.",
              "Assessment limit: The prototype's risk class does not stand in for the RFI's own risk assessment (F-15).",
            ],
            evidence_examples: [
              "Updated risk taxonomy and approved risk process",
              "Closure proof for a gap: Updated risk taxonomy and approved risk process",
            ],
          },
        ],
      },
      {
        title: "Training and awareness",
        description:
          "AI/ML awareness, education, workshops and Board literacy. CISD 61(1) to 61(5).",
        order_no: 3,
        items: [
          {
            title: "BOG-AI-059 Ongoing AI/ML awareness",
            description:
              "Ongoing AI/ML awareness and education programmes are required at every level, from the Board to operational staff. CISD 2026 61(1). Obligation: mandatory. NIST AI RMF: GV-2.2. Interscope assessment: institution level.",
            order_no: 1,
            summary:
              "CISD 2026 61(1): 1. To ensure effective governance and responsible adoption of AI and ML technologies, RFI’s must establish ongoing AI and ML awareness and education programs across all organisational levels (e.g., the Board, senior management, data scientists, and operational staff).",
            questions: [
              "Control activity: AI/ML education. Has it been done and recorded?",
              "Does it apply here? Institution-level (outside prototype scope): not assessed.",
              "Who is accountable, and when? Board / Senior Management / CISO / HR / Ongoing.",
              "Is this gap present? Training reaches technical staff but excludes the Board. If so: Establish ongoing AI/ML education for all relevant organisational levels.",
            ],
            evidence_examples: [
              "Training plan and completion records across levels",
              "Closure proof for a gap: Training plan and completion records across levels",
            ],
          },
          {
            title: "BOG-AI-060 Ethical, legal and security education",
            description:
              "The programmes must cover the ethical, legal and security implications of AI/ML in financial services. CISD 2026 61(2). Obligation: mandatory. NIST AI RMF: GV-2.2. Interscope assessment: institution level.",
            order_no: 2,
            summary:
              "CISD 2026 61(2): 2. The educational programs must emphasise aspects such as ethics, legal, and security implications of AI and ML use in financial services.",
            questions: [
              "Control activity: AI/ML education. Has it been done and recorded?",
              "Does it apply here? Institution-level (outside prototype scope): not assessed.",
              "Who is accountable, and when? Senior Management / CISO / HR / Ongoing.",
              "Is this gap present? AI awareness training covers features but not ethical, legal or security implications. If so: Update the curriculum to address these implications in financial services.",
              "Assessment limit: 'such as' makes the topic list illustrative.",
            ],
            evidence_examples: [
              "Approved curriculum and delivery evidence",
              "Closure proof for a gap: Approved curriculum and delivery evidence",
            ],
          },
          {
            title: "BOG-AI-061 Model risks and regulatory expectations education",
            description:
              "Training must cover AI/ML model risks (for example bias, explainability and data integrity) and regulatory expectations on accountability, transparency and data privacy. CISD 2026 61(3). Obligation: mandatory. NIST AI RMF: GV-2.2. Interscope assessment: institution level.",
            order_no: 3,
            summary:
              "CISD 2026 61(3): 3. Training must cover understanding aspects such as the risks associated with AI and ML models (e.g., bias, explainability, and data integrity) as well as regulatory expectations for accountability, transparency, and data privacy protection.",
            questions: [
              "Control activity: AI/ML education. Has it been done and recorded?",
              "Does it apply here? Institution-level (outside prototype scope): not assessed.",
              "Who is accountable, and when? Senior Management / CISO / HR / Ongoing.",
              "Is this gap present? Training omits bias, explainability, data integrity or privacy expectations. If so: Cover model risks and accountability, transparency and privacy expectations in training.",
              "Assessment limit: 'such as' and 'e.g.' make the lists illustrative.",
            ],
            evidence_examples: [
              "Course materials and completion evidence",
              "Closure proof for a gap: Course materials and completion evidence",
            ],
          },
          {
            title: "BOG-AI-062 Workshops and simulations",
            description:
              "Regular workshops, certification pathways and scenario-based simulations are recommended to build competence in AI/ML risk. CISD 2026 61(4). Obligation: should. NIST AI RMF: GV-2.2, GV-4.1. Interscope assessment: institution level.",
            order_no: 4,
            summary:
              "CISD 2026 61(4): 4. RFI’s should implement regular workshops, certification pathways, and scenario-based simulations to develop competence in identifying and mitigating AI and ML related risks.",
            questions: [
              "Control activity: AI/ML education. Has it been done and recorded?",
              "Does it apply here? Institution-level (outside prototype scope): not assessed.",
              "Who is accountable, and when? Senior Management / CISO / HR / Regular.",
              "Is this gap present? No practical AI risk exercises are available. If so: Consider regular workshops, certification pathways and scenario-based simulations as recommended.",
            ],
            evidence_examples: [
              "Training schedule and exercise outcomes",
              "Record as improvement, not automatic mandatory deficiency",
              "Closure proof for a gap: Training schedule and exercise outcomes; record as improvement, not automatic mandatory deficiency. Recommendation, not a standalone mandatory failure",
            ],
          },
          {
            title: "BOG-AI-063 Board AI/ML literacy",
            description:
              "The Board is expected to build AI/ML literacy into its governance so that deployment decisions align with risk appetite, compliance obligations and BoG supervisory principles. CISD 2026 61(5). Obligation: should. NIST AI RMF: GV-2.3, GV-2.2. Interscope assessment: institution level.",
            order_no: 5,
            summary:
              "CISD 2026 61(5): 5. The Board should demonstrate informed oversight by integrating AI and ML literacy into its governance processes, ensuring that decisions about AI and ML deployment align with the RFI’s risk appetite, compliance obligations, and BoG supervisory principles for trustworthy and secure AI and ML.",
            questions: [
              "Control activity: Board oversight. Has it been done and recorded?",
              "Does it apply here? Institution-level (outside prototype scope): not assessed.",
              "Who is accountable, and when? Board / Ongoing.",
              "Is this gap present? Board discussions do not show informed consideration of AI risk appetite. If so: Develop Board literacy and incorporate AI governance considerations into decisions as recommended.",
              "Assessment limit: 'BoG supervisory principles for trustworthy and secure AI and ML' are not defined in the text reviewed (watch item W-1).",
            ],
            evidence_examples: [
              "Board training and decision records",
              "Do not label recommendation alone a mandatory violation",
              "Closure proof for a gap: Board training and decision records; do not label recommendation alone a mandatory violation. Recommendation, not a standalone mandatory failure",
            ],
          },
        ],
      },
      {
        title: "Reports",
        description: "Quarterly reporting on AI to senior management and the Board. CISD 100(9).",
        order_no: 4,
        items: [
          {
            title: "BOG-AI-018 Quarterly senior management and Board reporting",
            description:
              "Senior Management and the Board get AI/ML reports at least quarterly: performance, risk metrics, incidents, planned changes. CISD 2026 100(9). Obligation: mandatory. NIST AI RMF: GV-1.5, GV-2.3, MG-4.1. Interscope assessment: institution level.",
            order_no: 1,
            summary:
              "CISD 2026 100(9): 9. Senior Management and the Board must receive periodic (at least quarterly) reports on AI/ML Model performance, risk metrics (e.g. drift, error rates, bias assessments), incidents and planned model changes.",
            questions: [
              "Control activity: Confirm quarterly reports reached Board and Senior Management. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? CRO; Board secretary / At least quarterly.",
              "Is this gap present? Board reporting omits model incidents and planned changes. If so: Prepare at least quarterly AI/ML performance, risk, incident and change reporting to Senior Management and Board.",
              "Assessment limit: CONFLICT: Annexure E 2(c) says board reporting at least annually. See Key Findings F-03.",
            ],
            evidence_examples: [
              "Four most recent quarterly reports",
              "Board minutes",
              "Closure proof for a gap: Dated reports and evidence of receipt or review",
            ],
          },
        ],
      },
    ],
  },
};

export default bogCisdAiInstitutionStructure;
