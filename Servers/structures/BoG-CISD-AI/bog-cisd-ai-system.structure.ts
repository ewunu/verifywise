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
export const bogCisdAiSystemStructure: FrameworkStructure = {
  id: 31,
  key: "bog-cisd-ai-system",
  framework_type: "bog_cisd_ai_system",
  displayName: "BoG CISD 2026 AI controls (use case)",
  tables: {
    l1_struct: "bog_cisd_ai_sys_groups_struct",
    l2_struct: "bog_cisd_ai_sys_controls_struct",
    l2_impl: "bog_cisd_ai_sys_controls",
    l2_risks: "bog_cisd_ai_sys_controls__risks",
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
    control: "CISD AI use case controls",
  },
  seed: {
    name: "BoG CISD 2026 AI controls (use case)",
    description:
      "Bank of Ghana CISD 2026 AI and ML requirements assessed per AI system: 52 controls from the Interscope handbook (BOG-AI-001 to 065), with clause references and NIST AI RMF mappings.",
    version: "2026",
    is_organizational: false,
    hierarchy: {
      type: "two_level",
      level1_name: "Menu",
      level2_name: "Control",
    },
    structure: [
      {
        title: "Governance hub",
        description:
          "Annexure E status and the AI governance committee charter for the AI system. CISD 114(2), Annexure E 2(a).",
        order_no: 1,
        items: [
          {
            title: "BOG-AI-021 Annexure E regulatory status",
            description:
              "Compliance with Annexure E is mandatory under 114(2), which makes it an integral part of the Directive. The Annexures introduction describes guidance applied by risk assessment; preserve and disclose both without resolving the difference (D-5). CISD 2026 114(2). Obligation: mandatory. NIST AI RMF: GV-1.1. Interscope assessment: explanation only.",
            order_no: 1,
            summary:
              "CISD 2026 114(2): 2. The specific controls, technical requirements, and implementation guidance for the areas listed in paragraph 114(1) are detailed in Annexure E – AI/ML Governance and Control Guidelines, which forms an integral part of this Directive. Compliance with the provisions of Annexure E is mandatory.",
            questions: [
              "Control activity: Apply Annexure E controls. Has it been done and recorded?",
              "Does it apply here? All in-scope systems.",
              "Who is accountable, and when? Board / CRO / Ongoing.",
              "Is this gap present? Annexure E controls are dismissed as merely optional. If so: Document applicability under 114(2), risk scaling and any unresolved textual ambiguity for specialist review.",
              "Assessment limit: None for this sentence.",
            ],
            evidence_examples: [
              "See BOG-AI-025 to 052",
              "Closure proof for a gap: Approved scope and interpretation record, not a fabricated exemption",
            ],
          },
          {
            title: "BOG-AI-026 AI governance committee charter",
            description:
              "Committee with duties: strategy and risk appetite, framework oversight, approving high-risk models, resourcing. CISD 2026 Annexure E 2(a). Obligation: mandatory. NIST AI RMF: GV-2.1, GV-1.3, GV-1.4. Interscope assessment: partially assessed.",
            order_no: 2,
            summary:
              "CISD 2026 Annexure E 2(a): a. AI Governance Committee: The RFI shall establish a formal AI Governance Committee (or assign these responsibilities to an existing committee, such as the Cyber and Information Security Risk Management Committee) with a defined charter. This Committee shall be responsible for: i. Approving the institution’s AI/ML strategy and risk appetite; ii. Overseeing the AI/ML risk management framework; iii. Reviewing and approving high-risk AI/ML models before deployment; and iv. Ensuring appropriate resources, skills, and training are available for AI/ML governance.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? Board / Per risk cycle.",
              "Is this gap present? No committee is authorised to approve high-risk models. If so: Establish or designate a committee with a defined charter and the four specified responsibilities.",
              "Assessment limit: Same body as 100(3) committee? Not stated.",
            ],
            evidence_examples: [
              "Terms of reference",
              "Approvals of high-risk models",
              "Closure proof for a gap: Approved charter and applicable high-risk model approvals",
            ],
          },
        ],
      },
      {
        title: "Policies",
        description:
          "Digital innovation security policy covering bias and explainability. CISD 98(2)(o), (p).",
        order_no: 2,
        items: [
          {
            title: "BOG-AI-054 Digital innovation security policy",
            description:
              "Senior Management must ensure security policies for digital innovations address bias and discrimination, and lack of explainability (among items a to p). CISD 2026 98(2)(o), (p). Obligation: mandatory. NIST AI RMF: GV-1.2, MS-2.9, MS-2.11. Interscope assessment: explanation only.",
            order_no: 1,
            summary:
              "CISD 2026 98(2)(o), (p): 2. Senior Management shall ensure cyber security policies governing the use of digital innovations which addresses but not limited to the following: [items a. to n. omitted] o. Bias and Discrimination: Risks of unfair outcomes due to biased training data or model design. p. Lack of Explainability: Difficulty in understanding or justifying AI-driven decisions, which can undermine trust and accountability. Selected excerpt only: paragraph 98(2), items (o) and (p); items (a)–(n) are omitted.",
            questions: [
              "Control activity: Policy. Has it been done and recorded?",
              "Does it apply here? Explanation only.",
              "Who is accountable, and when? Board / Senior Management / DPO / Ongoing.",
              "Is this gap present? Policy omits bias and discrimination or lack of explainability. If so: Update the digital innovation security policy to address these two risks and review the remaining paragraph 98(2) topics separately.",
            ],
            evidence_examples: [
              "Approved policy and review record",
              "Closure proof for a gap: Approved policy and review record",
            ],
          },
        ],
      },
      {
        title: "Training and awareness",
        description: "Training for staff who oversee third-party AI. CISD 97(3).",
        order_no: 3,
        items: [
          {
            title: "BOG-AI-008 Vendor oversight staff training",
            description:
              "Staff who oversee AI/ML providers need periodic training on AI risk, ethics and compliance. CISD 2026 97(3). Obligation: mandatory. NIST AI RMF: GV-2.2. Interscope assessment: explanation only.",
            order_no: 1,
            summary:
              "CISD 2026 97(3): RFIs shall ensure that staff responsible for managing, overseeing or engaging with AI/ML service providers receive periodic education and awareness training on AI risk management, ethical implications and regulatory compliance obligations. Such training must be integrated into the institution’s overall cyber and information security and operational risk training framework.",
            questions: [
              "Control activity: Confirm training for vendor-oversight staff. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? HR / L&D; vendor owner / Periodic (frequency not stated)",
              "Is this gap present? Vendor managers have no AI risk or ethics training record. If so: Integrate periodic AI risk, ethics and compliance training into the existing risk training framework.",
              "Assessment limit: Historical workbook note (not a new interpretation): Frequency not specified in text obtained.",
            ],
            evidence_examples: [
              "Training records with dates",
              "Closure proof for a gap: Training curriculum, attendance and completion records",
            ],
          },
        ],
      },
      {
        title: "AI inventory",
        description:
          "Scope, proportionality and the inventory record of each AI system. CISD 100(1), 100(4), Annexure E 1 and 2(d).",
        order_no: 4,
        items: [
          {
            title: "BOG-AI-010 Core business AI applicability",
            description:
              "Applicability trigger: any RFI that adopts, deploys or operates AI/ML models in any core business process (such as risk decision-making, customer interaction, fraud detection, credit scoring, predictive analytics or system operations) must apply governance, security and risk management controls under the directive and Annexure E. CISD 2026 100(1). Obligation: scope. NIST AI RMF: MP-1.1, GV-1.1. Interscope assessment: directly assessed.",
            order_no: 1,
            summary:
              "CISD 2026 100(1): 1. RFIs that adopt, deploy, or operate artificial intelligence or machine learning models (collectively “AI/ ML Models”) in any core business process such as risk decision-making, customer interaction, fraud detection, credit scoring, predictive analytics, or system operations, must implement governance, security, and risk management controls in accordance with this Directive and the principles outlined in Annex E (AI/ML Governance & Control Guidelines).",
            questions: [
              "Control activity: Determine whether each system is in scope. Has it been done and recorded?",
              "Does it apply here? All RFIs using AI/ML. RFI and AI/ML are defined terms (Part XXI Interpretation); definitions not yet verified.",
              "Who is accountable, and when? CRO / CISO / At intake.",
              "Is this gap present? An AI-supported fraud process was omitted from scope. If so: Record use case, process and AI characteristics and confirm applicability with compliance.",
              "Assessment limit: Historical workbook note (not a new interpretation): Definitions of RFI and AI/ML in Part XXI not checked. 'AI/ ML' in the extracted text is a PDF line-break artefact. The paragraph says 'Annex E'; the annexure is titled 'Annexure E' (recorded, not corrected).",
            ],
            evidence_examples: [
              "System description",
              "Confirmation that it uses AI/ML",
              "Closure proof for a gap: Approved system scope record and rationale",
            ],
          },
          {
            title: "BOG-AI-013 Model inventory and metadata",
            description:
              "Keep an inventory of every AI/ML model in use or in development, with metadata such as owner, version, input data sources, business purpose, validation summary, control status, risk rating and dependencies. CISD 2026 100(4). Obligation: mandatory. NIST AI RMF: GV-1.6, MP-1.1. Interscope assessment: directly assessed.",
            order_no: 2,
            summary:
              "CISD 2026 100(4): 4. The RFI must document and maintain a model inventory of all AI/ML models in use or under development, including metadata such as owner, version, input data sources, business purpose, validation summaries, control status, risk ratings, and dependencies.",
            questions: [
              "Control activity: Check inventory entry and required fields. Has it been done and recorded?",
              "Does it apply here? Every in-scope system, including those under development.",
              "Who is accountable, and when? Model owner; Model Risk / Maintained continuously.",
              "Is this gap present? A production model is absent from the inventory. If so: Register the model and populate applicable metadata, with named owner and update process.",
              "Assessment limit: 'such as' suggests the field list is a minimum example, not exhaustive.",
            ],
            evidence_examples: [
              "Inventory extract for the system",
              "Closure proof for a gap: Current inventory entry reconciled to the deployed model",
            ],
          },
          {
            title: "BOG-AI-025 Annexure E scope and proportionality",
            description:
              "Annexure E sets mandatory controls, scaled to each model's risk as the institution assesses it. CISD 2026 Annexure E 1 (Introduction and scope). Obligation: scope. NIST AI RMF: GV-1.3, MP-1.5. Interscope assessment: specialist assessment required.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 1 (Introduction and scope): 1. This Annex provides the mandatory requirements and control objectives for the governance, risk management, and security of Artificial Intelligence (AI) and Machine Learning (ML) systems used by Regulated Financial Institutions (RFIs). 2. The controls defined herein apply to all AI/ML systems covered under Part XXI, paragraph 118(2), regardless of their development origin or deployment model. The rigor of implementation must be commensurate with the model’s risk classification as determined by the RFI’s risk assessment.",
            questions: [
              "Control activity: Classify every system's risk and scale controls. Has it been done and recorded?",
              "Does it apply here? Intended: all in-scope AI/ML systems.",
              "Who is accountable, and when? Model Risk / At intake and on change.",
              "Is this gap present? Vendor models are excluded solely because they are externally developed. If so: Assess scope regardless of development origin or deployment model; document risk-proportionate implementation.",
              "Assessment limit: BROKEN CROSS-REFERENCE: Part XXI is 'Interpretation' (definitions). Para 118 sits in Part XX and covers patch and configuration validation. See F-01. Not corrected.",
            ],
            evidence_examples: [
              "Documented risk assessment per system",
              "Closure proof for a gap: Approved applicability and risk assessment, with cross-reference uncertainty recorded",
            ],
          },
          {
            title: "BOG-AI-029 Comprehensive AI inventory",
            description:
              "Maintain an AI inventory. CISD 2026 Annexure E 2(d). Obligation: mandatory. NIST AI RMF: GV-1.6. Interscope assessment: directly assessed.",
            order_no: 4,
            summary:
              "CISD 2026 Annexure E 2(d): d. AI Inventory: The RFI shall maintain a comprehensive, up-to-date inventory of all AI/ML models in use, development, or pilot, including metadata such as model owner, version, purpose, data sources, risk rating, and deployment status.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model Risk / Per risk cycle.",
              "Is this gap present? Pilot models are not included in the register. If so: Add pilot, development and deployed models, with relevant metadata and ownership.",
              "Assessment limit: Field list may differ from 100(4); not compared verbatim.",
            ],
            evidence_examples: [
              "Inventory entry",
              "Closure proof for a gap: Reconciled inventory showing lifecycle and model versions",
            ],
          },
        ],
      },
      {
        title: "Approvals",
        description:
          "Board consideration, Board decision and prior written Bank of Ghana approval for new digital innovations. CISD 98(1), 98(3), 98(4).",
        order_no: 5,
        items: [
          {
            title: "BOG-AI-053 Preliminary Board consideration",
            description:
              "Board must consider AI adoption and decide on preliminary approval before the technology is implemented. CISD 2026 98(1). Obligation: mandatory. NIST AI RMF: MG-1.1, GV-2.3. Interscope assessment: explanation only.",
            order_no: 1,
            summary:
              "CISD 2026 98(1): 1. An RFI considering the adoption of digital innovations such as Blockchain, AI, Virtual Assets, Quantum Computing, and Robotics shall present the adoption to the Board prior to implementing the technology. The Board shall discuss the risks involved and decide whether to grant its preliminary approval and direct Senior Management on steps required accordingly.",
            questions: [
              "Control activity: BoG approval / governance gate. Has it been done and recorded?",
              "Does it apply here? Explanation only: not assessed by the prototype.",
              "Who is accountable, and when? Board / Senior Management / DPO / Before implementation.",
              "Is this gap present? Digital innovation proceeds without preliminary Board consideration. If so: Present the proposed innovation and document Board consideration and preliminary decision before implementation.",
            ],
            evidence_examples: [
              "Board submission and dated decision record",
              "Closure proof for a gap: Board submission and dated decision record",
            ],
          },
          {
            title: "BOG-AI-055 Board approval or rejection",
            description:
              "Board approves or rejects use of digital innovations 'based on paragraph 97(2)'. The reference appears to mean 98(2); recorded, not corrected (F-09). CISD 2026 98(3). Obligation: mandatory. NIST AI RMF: MG-1.1. Interscope assessment: explanation only.",
            order_no: 2,
            summary:
              "CISD 2026 98(3): 3. The Board shall either reject or approve the RFI’s use of digital innovations based on paragraph 97(2).",
            questions: [
              "Control activity: Governance. Has it been done and recorded?",
              "Does it apply here? Explanation only.",
              "Who is accountable, and when? Board / Senior Management / DPO / Ongoing.",
              "Is this gap present? Implementation proceeded without a recorded Board decision. If so: Obtain and document the Board decision through the applicable governance process; seek clarification of the source cross-reference.",
              "Assessment limit: 98(3) cross-reference to 97(2) appears erroneous (F-09).",
            ],
            evidence_examples: [
              "Dated Board decision and documented interpretation",
              "Closure proof for a gap: Dated Board decision and documented interpretation",
            ],
          },
          {
            title: "BOG-AI-056 Prior written regulatory approval request",
            description:
              "Seek prior written approval from BoG and all relevant regulators before implementing a digital innovation. The provision says seek, not obtain; this prototype does not assess prior approvals. CISD 2026 98(4). Obligation: mandatory. NIST AI RMF: GV-1.1. Interscope assessment: explanation only.",
            order_no: 3,
            summary:
              "CISD 2026 98(4): 4. An RFI shall seek prior written approval from BoG and all relevant regulators before implementation of a digital innovation.",
            questions: [
              "Control activity: Regulatory approval. Has it been done and recorded?",
              "Does it apply here? Explanation only: the prototype does NOT check whether this approval exists.",
              "Who is accountable, and when? Board / Senior Management / DPO / Before implementation.",
              "Is this gap present? No record that prior written approval was sought before implementation. If so: Seek applicable prior written approvals from BoG and relevant regulators, with counsel determining process and scope.",
              "Assessment limit: Whether 98(4) approval is per AI system or per technology is unclear (F-09).",
            ],
            evidence_examples: [
              "Dated requests and regulatory correspondence",
              "Do not equate seeking with obtaining approval",
              "Closure proof for a gap: Dated requests and regulatory correspondence; do not equate seeking with obtaining approval",
            ],
          },
        ],
      },
      {
        title: "Third-party AI",
        description:
          "Contract clauses, due diligence and continuing oversight for AI supplied or managed by a third party. CISD 97 and Annexure E 6(i).",
        order_no: 6,
        items: [
          {
            title: "BOG-AI-001 Third-party AI contract scope",
            description:
              "Any contract with a third party that touches AI/ML must address transparency, accountability and oversight. ISO/IEC 42001 is referenced as a standard. The scope also covers 'algorithmic decision-making systems'; this clarifies applicability only and does not change the assessment. CISD 2026 97(1). Obligation: mandatory. NIST AI RMF: GV-6.1, MP-4.1. Interscope assessment: partially assessed.",
            order_no: 1,
            summary:
              "CISD 2026 97(1): All contracts between RFI’s and Third Parties involving the use, deployment, or management of AI, ML, or algorithmic decision-making systems shall include explicit provisions addressing transparency, accountability, and oversight in line with applicable standards such as ISO/IEC 42001.",
            questions: [
              "Control activity: Review AI/ML contracts against the six clauses in 97(2). Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Procurement / Legal; system owner / At signing and renewal.",
              "Is this gap present? AI service is covered only by a generic software contract. If so: Map the signed agreement against all six 97(2) clauses and obtain legal review of any amendments.",
              "Assessment limit: Whether referencing ISO/IEC 42001 implies certification is required is not established. Treat as a reference standard only.",
            ],
            evidence_examples: [
              "Signed contract",
              "Clause-by-clause mapping",
              "Closure proof for a gap: Executed contract and approved clause mapping",
            ],
          },
          {
            title: "BOG-AI-002 Model transparency",
            description:
              "The contract must contain a model transparency clause. CISD 2026 97(2)(a). Obligation: mandatory. NIST AI RMF: GV-6.1, MP-2.2, MS-2.8, MS-2.9. Interscope assessment: directly assessed.",
            order_no: 2,
            summary:
              "CISD 2026 97(2)(a): a. Model Transparency: Clear disclosure of model purpose, data sources, training methods, performance metrics, and explainability level to allow supervisory and institutional understanding of algorithmic behaviour.",
            questions: [
              "Control activity: Confirm the model transparency clause is present and adequate. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal; system owner / At signing and renewal.",
              "Is this gap present? Vendor will not disclose training data sources or explainability level. If so: Agree documented disclosure requirements and obtain model transparency documentation.",
              "Assessment limit: Adequacy of wording is a legal judgement; the agent only checks presence.",
            ],
            evidence_examples: [
              "Clause requiring disclosure of purpose, data sources, training methods, performance metrics and explainability",
              "Closure proof for a gap: Signed clause and disclosure pack reviewed by legal and model risk",
            ],
          },
          {
            title: "BOG-AI-003 Regulatory and institutional audit access",
            description:
              "The contract must contain an audit access clause. CISD 2026 97(2)(b). Obligation: mandatory. NIST AI RMF: GV-6.1, MS-1.3. Interscope assessment: directly assessed.",
            order_no: 3,
            summary:
              "CISD 2026 97(2)(b): b. Audit Access: Full audit rights for BoG and the RFI’s to review model design, training data lineage, algorithmic logic, performance logs, and control mechanisms, ensuring compliance with regulatory and ethical standards.",
            questions: [
              "Control activity: Confirm the audit access clause is present and adequate. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal; system owner / At signing and renewal.",
              "Is this gap present? Contract gives audit access to the RFI but not BoG. If so: Negotiate explicit audit rights for both parties covering the specified records.",
              "Assessment limit: Agent checks that BoG is named, not only the RFI.",
            ],
            evidence_examples: [
              "Clause giving audit rights to BOTH Bank of Ghana and the RFI over model design, training data lineage, logic and controls",
              "Closure proof for a gap: Executed amendment with legal sign-off",
            ],
          },
          {
            title: "BOG-AI-004 Model performance guarantees",
            description:
              "The contract must contain a performance guarantees clause. CISD 2026 97(2)(c). Obligation: mandatory. NIST AI RMF: GV-6.1, GV-6.2, MS-2.5. Interscope assessment: directly assessed.",
            order_no: 4,
            summary:
              "CISD 2026 97(2)(c): c. Performance Guarantees: Explicit SLAs and performance indicators addressing model accuracy, fairness, robustness, and operational reliability, including fallback and fail-safe procedures.",
            questions: [
              "Control activity: Confirm the performance guarantees clause is present and adequate. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal; system owner / At signing and renewal.",
              "Is this gap present? SLA measures uptime but not fairness or robustness. If so: Agree model accuracy, fairness, robustness, reliability and fallback commitments.",
              "Assessment limit: Adequacy of wording is a legal judgement; the agent only checks presence.",
            ],
            evidence_examples: [
              "SLAs covering accuracy, fairness, robustness and fallback procedures",
              "Closure proof for a gap: Executed SLA with measurable criteria and fallback provisions",
            ],
          },
          {
            title: "BOG-AI-005 Liability and accountability",
            description:
              "The contract must contain a liability and accountability clause. CISD 2026 97(2)(d). Obligation: mandatory. NIST AI RMF: GV-6.1, MS-2.8. Interscope assessment: directly assessed.",
            order_no: 5,
            summary:
              "CISD 2026 97(2)(d): d. Liability and Accountability: Defined liability provisions for errors, bias, misuse, or harm resulting from AI/ML system behaviour, including obligations for rectification and compensation mechanisms where applicable.",
            questions: [
              "Control activity: Confirm the liability and accountability clause is present and adequate. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal; system owner / At signing and renewal.",
              "Is this gap present? No agreed responsibility for harmful or biased outputs. If so: Clarify liability and corrective-action obligations with counsel.",
              "Assessment limit: Adequacy of wording is a legal judgement; the agent only checks presence.",
            ],
            evidence_examples: [
              "Clause on liability and remediation for errors, bias, misuse or harm",
              "Closure proof for a gap: Executed liability and remediation terms",
            ],
          },
          {
            title: "BOG-AI-006 Retraining and version control",
            description:
              "The contract must contain a retraining and version control clause. CISD 2026 97(2)(e). Obligation: mandatory. NIST AI RMF: GV-6.1, MG-3.1. Interscope assessment: directly assessed.",
            order_no: 6,
            summary:
              "CISD 2026 97(2)(e): e. Retraining and Version Control: Mandatory inclusion of clauses governing periodic model retraining, version management, documentation of updates, and notification obligations prior to significant algorithmic or data-related changes.",
            questions: [
              "Control activity: Confirm the retraining and version control clause is present and adequate. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal; system owner / At signing and renewal.",
              "Is this gap present? Vendor can update the model without advance notice. If so: Agree retraining, version documentation and significant-change notification provisions.",
              "Assessment limit: Adequacy of wording is a legal judgement; the agent only checks presence.",
            ],
            evidence_examples: [
              "Clause on retraining, versioning and advance notice of significant changes",
              "Closure proof for a gap: Executed clause and example version notice process",
            ],
          },
          {
            title: "BOG-AI-007 Algorithmic dispute resolution",
            description:
              "The contract must contain a dispute resolution clause. CISD 2026 97(2)(f). Obligation: mandatory. NIST AI RMF: GV-6.1, MS-3.3, GV-5.1. Interscope assessment: directly assessed.",
            order_no: 7,
            summary:
              "CISD 2026 97(2)(f): f. Dispute Resolution for Algorithmic Decisions: Provisions for transparent, traceable, and fair dispute resolution mechanisms related to decisions made or influenced by AI/ML systems, ensuring human oversight and appeal rights for affected parties.",
            questions: [
              "Control activity: Confirm the dispute resolution clause is present and adequate. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal; system owner / At signing and renewal.",
              "Is this gap present? Customers cannot challenge vendor-supported decisions through a traceable process. If so: Establish contractual dispute and appeal arrangements with human oversight.",
              "Assessment limit: Adequacy of wording is a legal judgement; the agent only checks presence.",
            ],
            evidence_examples: [
              "Clause on traceable dispute resolution with human oversight and appeal rights",
              "Closure proof for a gap: Executed dispute clause and tested escalation route",
            ],
          },
          {
            title: "BOG-AI-009 Bank of Ghana contractual oversight",
            description:
              "Bank of Ghana may review, approve or require changes to AI/ML contract terms that conflict with national cyber, data protection or financial stability objectives. CISD 2026 97(4). Obligation: bog power. NIST AI RMF: GV-1.1. Interscope assessment: explanation only.",
            order_no: 8,
            summary:
              "CISD 2026 97(4): BoG reserves the right to review, approve, or require modification of any AI/ML-related contractual terms deemed inconsistent with national cyber and information security, data protection, or financial stability objectives.",
            questions: [
              "Control activity: Agent notes that BoG may require contract changes. Has it been done and recorded?",
              "Does it apply here? BoG power, not an RFI action. Informational.",
              "Who is accountable, and when? n/a / n/a.",
              "Is this gap present? A regulatory request to revise terms remains unaddressed. If so: Escalate any actual BoG request to legal and track the response; do not invent a standing certification requirement.",
            ],
            evidence_examples: [
              "Applicable correspondence and documented response, if a request exists",
              "Closure proof for a gap: Applicable correspondence and documented response, if a request exists. Supervisory power, not a standalone RFI obligation; a POA&M is relevant only to an actual unresolved request",
            ],
          },
          {
            title: "BOG-AI-041 Vendor AI due diligence",
            description:
              "Before procuring or integrating a third-party AI/ML system, conduct comprehensive due diligence on vendor AI governance, security practices, data handling and model transparency. CISD 2026 Annexure E 6(i)(i). Obligation: mandatory. NIST AI RMF: MP-4.1, GV-6.1. Interscope assessment: directly assessed.",
            order_no: 9,
            summary:
              "CISD 2026 Annexure E 6(i)(i): i. Vendor Due Diligence: Before procuring or integrating any third-party AI/ML system, the RFI shall conduct a comprehensive due diligence assessment of the vendor’s AI governance, security practices, data handling procedures, and model transparency.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Procurement / Per risk cycle.",
              "Is this gap present? Procurement review omits model transparency and data handling. If so: Complete pre-procurement or integration due diligence covering AI governance, security, data handling and transparency.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Due diligence file",
              "Closure proof for a gap: Approved due diligence assessment and resolved exceptions",
            ],
          },
          {
            title: "BOG-AI-042 Vendor contractual requirements",
            description:
              "Four contractual items for vendor models. CISD 2026 Annexure E 6(i)(ii). Obligation: mandatory. NIST AI RMF: GV-6.1. Interscope assessment: directly assessed.",
            order_no: 10,
            summary:
              "CISD 2026 Annexure E 6(i)(ii): ii. Contractual Requirements: Contracts with AI/ML vendors must explicitly include: 1. The right for the RFI and the Bank of Ghana to audit the vendor’s controls, model development processes, and relevant documentation; 2. Clear definitions of model ownership, intellectual property, and liability for errors, bias, or security breaches; 3. Performance guarantees and SLAs covering model accuracy, fairness, and availability; and 4. The RFI’s right to independently validate, retrain, or replace the vendor’s model. Source transcription spans two pages; running headers and page breaks omitted.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? Legal / Per risk cycle.",
              "Is this gap present? Vendor contract omits independent validation or replacement rights. If so: Obtain legal review and amend the agreement against all four Annexure E contract requirements.",
              "Assessment limit: Historical workbook note (not a new interpretation): Four items not listed in text obtained; likely overlap 97(2).",
            ],
            evidence_examples: [
              "Contract",
              "Closure proof for a gap: Executed terms and legal clause crosswalk",
            ],
          },
          {
            title: "BOG-AI-043 Continuing vendor oversight",
            description:
              "Continuing oversight of vendor models. CISD 2026 Annexure E 6(i)(iii). Obligation: mandatory. NIST AI RMF: MG-3.1, MG-3.2. Interscope assessment: directly assessed.",
            order_no: 11,
            summary:
              "CISD 2026 Annexure E 6(i)(iii): iii. Ongoing Oversight: The RFI shall maintain ongoing oversight of third-party AI models, including regular reviews of vendor-provided reports and independent monitoring of model performance.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Applies only where an AI/ML system or service is supplied, deployed or managed by a third party.",
              "Who is accountable, and when? System owner / Per risk cycle.",
              "Is this gap present? No independent monitoring of a vendor model after procurement. If so: Schedule vendor report reviews and independent performance monitoring.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Vendor performance reviews",
              "Closure proof for a gap: Dated review records and monitoring results",
            ],
          },
        ],
      },
      {
        title: "Data and privacy",
        description:
          "Data lineage, quality, privacy safeguards and the data privacy impact assessment. CISD 99(2), Annexure E 3(f).",
        order_no: 7,
        items: [
          {
            title: "BOG-AI-031 Data lineage and provenance",
            description:
              "Document the source, ownership and all transformations of data used for training, validation and testing to ensure traceability and auditability. CISD 2026 Annexure E 3(f)(i). Obligation: mandatory. NIST AI RMF: MP-2.3, MS-2.1. Interscope assessment: directly assessed.",
            order_no: 1,
            summary:
              "CISD 2026 Annexure E 3(f)(i): i. Data Lineage and Provenance: The RFI must document the source, ownership, and all transformations applied to data used for training, validation, and testing of AI/ML models to ensure traceability and auditability.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Data owner / Per risk cycle.",
              "Is this gap present? Training dataset transformations are undocumented. If so: Document source, ownership and transformations for training, validation and test datasets.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Lineage documentation",
              "Closure proof for a gap: Versioned lineage record reconciled to datasets",
            ],
          },
          {
            title: "BOG-AI-032 Data quality",
            description:
              "Data quality controls for AI/ML data. CISD 2026 Annexure E 3(f)(ii). Obligation: mandatory. NIST AI RMF: MS-2.1, MS-2.5. Interscope assessment: directly assessed.",
            order_no: 2,
            summary:
              "CISD 2026 Annexure E 3(f)(ii): ii. Data Quality: Processes shall be implemented to ensure that data used for AI/ML is accurate, complete, and representative of the intended use case. Data quality metrics must be defined and monitored.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Data owner / Per risk cycle.",
              "Is this gap present? No documented measures of dataset completeness or representativeness. If so: Define and monitor relevant data quality metrics and remediate identified issues.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Data quality checks and results",
              "Closure proof for a gap: Data quality results, thresholds and reviewed corrective actions",
            ],
          },
          {
            title: "BOG-AI-033 Privacy safeguards",
            description:
              "Use privacy-preserving techniques, including anonymisation, pseudonymisation and differential privacy, where personal data is used. Strictly prohibit and technically prevent re-identification of anonymised data. DPIA remains unassessed. CISD 2026 Annexure E 3(f)(iii). Obligation: mandatory. NIST AI RMF: MS-2.10. Interscope assessment: directly assessed.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 3(f)(iii): iii. Privacy Safeguards: The RFI shall implement privacy-preserving techniques, including anonymisation, pseudonymisation, and differential privacy, where personal data is used, in full compliance with the Data Protection Act, 2012 (Act 843). Re-identification of anonymised data must be strictly prohibited and technically prevented.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Systems using personal data.",
              "Who is accountable, and when? DPO / Per risk cycle.",
              "Is this gap present? Personal data is used without evidence of appropriate privacy-preserving controls. If so: Obtain privacy specialist review and implement applicable safeguards, including prevention of re-identification of anonymised data.",
              "Assessment limit: Interaction with Ghana Data Protection Act 2012 not assessed.",
            ],
            evidence_examples: [
              "DPIA or privacy assessment",
              "Closure proof for a gap: Privacy assessment and technical evidence demonstrating implemented safeguards",
            ],
          },
          {
            title: "BOG-AI-057 Data privacy impact assessment",
            description:
              "A DPIA is required for ALL technology projects, whether or not personal data is processed ('especially' those with personal or sensitive data). Not assessed by the prototype; every report lists it as unassessed. CISD 2026 99(2). Obligation: mandatory. NIST AI RMF: MS-2.10, MP-5.1. Interscope assessment: explanation only.",
            order_no: 4,
            summary:
              "CISD 2026 99(2): 2. RFIs shall conduct a Data Privacy Impact Assessment (DPIA) for all technology projects, especially those involving personal or sensitive information.",
            questions: [
              "Control activity: Privacy. Has it been done and recorded?",
              "Does it apply here? Explanation only: NOT assessed. Not limited to personal data.",
              "Who is accountable, and when? Board / Senior Management / DPO / Ongoing.",
              "Is this gap present? A technology project has no documented DPIA. If so: Conduct a DPIA for the technology project and address identified privacy risks with specialist oversight.",
            ],
            evidence_examples: [
              "Completed DPIA and reviewed action record",
              "Closure proof for a gap: Completed DPIA and reviewed action record",
            ],
          },
        ],
      },
      {
        title: "Risk tiering and register",
        description:
          "AI-specific risk assessment and its link to the enterprise risk register. CISD 100(8), Annexure E 2(e).",
        order_no: 8,
        items: [
          {
            title: "BOG-AI-017 AI risk register integration",
            description:
              "AI/ML risks go in the institution's risk register and are assessed under Part V. CISD 2026 100(8). Obligation: mandatory. NIST AI RMF: GV-1.4, MG-1.2, MG-1.3, MS-3.1. Interscope assessment: explanation only.",
            order_no: 1,
            summary:
              "CISD 2026 100(8): 8. The RFI shall include AI/ML risks in their risk register, evaluate control effectiveness and mitigation in accordance with PART V - CYBER AND INFORMATION SECURITY RISK MANAGEMENT.",
            questions: [
              "Control activity: Confirm system risks are in the risk register. Has it been done and recorded?",
              "Does it apply here? Institution and system level.",
              "Who is accountable, and when? CRO / Per risk cycle.",
              "Is this gap present? Model risks appear in a technical document but not the enterprise risk register. If so: Record AI risks, control effectiveness and mitigation in the institutional risk process.",
              "Assessment limit: Part V method not reviewed.",
            ],
            evidence_examples: [
              "Risk register extract",
              "Closure proof for a gap: Updated risk register with reviewed mitigation and owners",
            ],
          },
          {
            title: "BOG-AI-030 AI-specific risk management",
            description:
              "Risk identification across the six named categories, then a risk assessment prior to the deployment of any new model and at least annually thereafter, approved by the AI Governance Committee (not checked by the prototype; see Coverage Matrix). CISD 2026 Annexure E 2(e). Obligation: mandatory. NIST AI RMF: MP-5.1, GV-4.2, MS-1.1. Interscope assessment: specialist assessment required.",
            order_no: 2,
            summary:
              "CISD 2026 Annexure E 2(e): e. AI/ML Risk Management i. Risk Identification: The RFI’s enterprise risk management framework shall explicitly include AI/ML-specific risks. At a minimum, the following risk categories must be assessed: 1. Adversarial Threats: Risks from data poisoning, model evasion, model inversion, and extraction attacks. 2. Model Integrity: Risks from model drift, concept shift, performance degradation, and cascading failures due to interconnected models. 3. Fairness and Ethics: Risks of bias, discrimination, and unfair outcomes based on protected or proxy attributes. 4. Explainability and Transparency: Risks arising from the inability to interpret or justify model decisions (“black box” risk). 5. Regulatory and Legal: Risks of non-compliance with data protection, consumer protection, and financial services laws. 6. Dependency Risk: Risks associated with third-party AI models, including lack of transparency and vendor lock-in. ii. Risk Assessment: A formal AI/ML risk assessment shall be conducted prior to the deployment of any new model and at least annually thereafter. The assessment must be documented and approved by the AI Governance Committee. Source transcription spans two pages; running headers and page breaks omitted.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model Risk; CRO / Per risk cycle.",
              "Is this gap present? Risk assessment omits adversarial threats or dependency risk. If so: Assess all six listed risk categories, document pre-deployment and at least annual assessments and obtain committee approval.",
              "Assessment limit: Historical workbook note (not a new interpretation): Six categories not listed in text obtained.",
            ],
            evidence_examples: [
              "Risk assessment per system",
              "Closure proof for a gap: Approved model risk assessment and risk register",
            ],
          },
        ],
      },
      {
        title: "Validation and testing",
        description:
          "Lifecycle governance, secure development, change control, pre-deployment testing, independent validation and security testing. CISD 100(2), 100(5), 122, Annexure E 4(g) and 5(h)(iii).",
        order_no: 9,
        items: [
          {
            title: "BOG-AI-011 Lifecycle governance objectives",
            description:
              "Full lifecycle control: protect systems and data, reduce bias, and keep models explainable and auditable. CISD 2026 100(2). Obligation: mandatory. NIST AI RMF: GV-1.2, MS-2.5, MS-2.9. Interscope assessment: partially assessed.",
            order_no: 1,
            summary:
              "CISD 2026 100(2): 2. The RFIs must ensure that AI/ML models are designed, developed, tested, validated, monitored, and maintained in a way that protects the confidentiality, integrity, and availability of systems and data, reduces bias, and guarantees explainability and auditability.",
            questions: [
              "Control activity: Lifecycle controls in place across design to retirement. Has it been done and recorded?",
              "Does it apply here? All in-scope systems.",
              "Who is accountable, and when? Model owner; Model Risk / Ongoing.",
              "Is this gap present? Model lifecycle records omit security, fairness or explainability considerations. If so: Map lifecycle activities to the applicable governance objectives and address gaps.",
              "Assessment limit: Umbrella obligation; detailed in Annexure E.",
            ],
            evidence_examples: [
              "Lifecycle policy",
              "Per-model lifecycle records",
              "Closure proof for a gap: Lifecycle records, tests and control mapping reviewed by accountable owners",
            ],
          },
          {
            title: "BOG-AI-014 Pre-production validation and approval",
            description:
              "Before production: independent validation (internal or external), adversarial testing and counterfactual analysis. The validation report, with a residual risk assessment, must be submitted to SM and the Board for approval. The text does not state that approval must precede deployment; the prototype treats it as due before production (interpretation). CISD 2026 100(5). Obligation: mandatory. NIST AI RMF: MS-1.3, MG-1.1, MG-1.4. Interscope assessment: directly assessed.",
            order_no: 2,
            summary:
              "CISD 2026 100(5): 5. Before deploying to production, AI/ML models must undergo independent validation (internal or external), adversarial testing (such as stress tests and injection of edge cases), and counterfactual analysis. The validation report, including a residual risk assessment, must be submitted to Senior Management and the Board for approval.",
            questions: [
              "Control activity: Confirm independent validation and approval predate go-live. Has it been done and recorded?",
              "Does it apply here? Every model before production.",
              "Who is accountable, and when? Model Risk; Board / Before production; after material change (see R-CHG-01)",
              "Is this gap present? Validation was performed by the build team or residual risks were not submitted for approval. If so: Arrange appropriate independent validation, adversarial and counterfactual testing, and submit the residual-risk report to Senior Management and Board.",
              "Assessment limit: Historical workbook note (not a new interpretation): 'Independent' is not defined in text obtained. Demo rule: validator must not be the build team. 122(2) (BOG-AI-065) adds independent validation at periodic intervals after deployment.",
            ],
            evidence_examples: [
              "Validation report naming validator",
              "Approval minute with date",
              "Closure proof for a gap: Independent report, test results and dated approval records; timing assessed under the approved methodology",
            ],
          },
          {
            title: "BOG-AI-034 Secure design and development",
            description:
              "Controlled design and development practices. CISD 2026 Annexure E 4(g)(i). Obligation: mandatory. NIST AI RMF: GV-4.1, MP-2.3. Interscope assessment: explanation only.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 4(g)(i): i. Design and Development: AI/ML systems shall be developed following a secure development lifecycle that incorporates security and privacy by design principles. This includes secure coding practices, code reviews, and the removal of features that could introduce bias or leak sensitive data.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model owner / Per risk cycle.",
              "Is this gap present? Development records do not show security or privacy review. If so: Integrate security and privacy by design, secure coding, code review and feature-risk checks.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Design documentation",
              "Closure proof for a gap: Design review, code review and relevant test evidence",
            ],
          },
          {
            title: "BOG-AI-035 Model versioning and change control",
            description:
              "ALL model changes (retraining, parameter adjustments, code updates) must be documented, approved and auditable. The prototype assesses this only for declared material changes (E14); ordinary change management is not assessed. CISD 2026 Annexure E 4(g)(ii). Obligation: mandatory. NIST AI RMF: MG-4.1, GV-1.4. Interscope assessment: partially assessed.",
            order_no: 4,
            summary:
              "CISD 2026 Annexure E 4(g)(ii): ii. Versioning and Change Management: Strict version control and change management processes must be in place for all AI/ML models. All changes, including retraining events, parameter adjustments, and code updates, must be documented, approved, and auditable.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model owner / Per risk cycle.",
              "Is this gap present? A parameter update has no approved change record. If so: Record all changes, including retraining and code updates, with approvals and traceable versions.",
              "Assessment limit: Historical workbook note (not a new interpretation): Definition of 'material change' not in text obtained.",
            ],
            evidence_examples: [
              "Version history",
              "Change records",
              "Closure proof for a gap: Approved change records and version history",
            ],
          },
          {
            title: "BOG-AI-036 Pre-deployment testing",
            description:
              "Four types of testing before use. CISD 2026 Annexure E 4(g)(iii). Obligation: mandatory. NIST AI RMF: MP-1.6, MS-2.1, MS-2.3, MS-2.11. Interscope assessment: partially assessed.",
            order_no: 5,
            summary:
              "CISD 2026 Annexure E 4(g)(iii): iii. Testing and Validation: Prior to deployment, all AI/ML models must undergo rigorous testing, including: 1. Functional and performance testing against defined business requirements; 2. Adversarial testing to evaluate resilience against manipulation; 3. Fairness testing to detect and measure bias across relevant demographic groups; and 4. Back-testing using historical data to validate predictive accuracy and financial impact.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model Risk / Per risk cycle.",
              "Is this gap present? Testing covers functionality but omits fairness or adversarial resilience. If so: Complete the applicable four testing categories and document results before deployment.",
              "Assessment limit: Historical workbook note (not a new interpretation): The four test types are not named in text obtained.",
            ],
            evidence_examples: [
              "Test reports",
              "Closure proof for a gap: Test plan and reports covering functionality/performance, adversarial, fairness and back-testing",
            ],
          },
          {
            title: "BOG-AI-037 High-risk independent validation",
            description:
              "High-risk models: independent validation by a party not involved in their development; validation reports approved by the AI Governance Committee before deployment (ISS-R). CISD 2026 Annexure E 4(g)(iv). Obligation: mandatory. NIST AI RMF: MS-1.3, MS-2.13. Interscope assessment: directly assessed.",
            order_no: 6,
            summary:
              "CISD 2026 Annexure E 4(g)(iv): iv. Independent Validation: High-risk AI/ML models must be subject to independent validation by a function or party not involved in their development. Validation reports must be reviewed and approved by the AI Governance Committee before deployment.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model Risk / Per risk cycle.",
              "Is this gap present? High-risk model validation was conducted by a developer. If so: Obtain validation by a party not involved in development and committee approval before deployment.",
              "Assessment limit: Duplicates 100(5).",
            ],
            evidence_examples: [
              "Independent validation report",
              "Closure proof for a gap: Independence evidence, validation report and dated approval",
            ],
          },
          {
            title: "BOG-AI-040 Robustness stress testing",
            description:
              "Test robustness under stress and edge conditions. CISD 2026 Annexure E 5(h)(iii). Obligation: mandatory. NIST AI RMF: MS-2.6, MS-2.7. Interscope assessment: directly assessed.",
            order_no: 7,
            summary:
              "CISD 2026 Annexure E 5(h)(iii): iii. Robustness Testing: Models shall be regularly stress-tested under scenarios involving data perturbations, missing inputs, or simulated attacks to ensure they behave reliably and safely under adverse conditions.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Model Risk / Per risk cycle.",
              "Is this gap present? Model behaviour under missing inputs has not been tested. If so: Run regular stress tests using perturbations, missing inputs and simulated attacks.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Robustness test results",
              "Closure proof for a gap: Dated stress test results and treatment of failures",
            ],
          },
          {
            title: "BOG-AI-064 AI-specific security and model testing",
            description:
              "AI/ML testing must evaluate adversarial robustness, model drift, bias and data poisoning. The prototype asks for these through E04 (drift), E08 (bias) and E09 (adversarial robustness and data poisoning). CISD 2026 122(1). Obligation: mandatory. NIST AI RMF: MS-2.4, MS-2.7, MS-2.11. Interscope assessment: partially assessed.",
            order_no: 8,
            summary:
              "CISD 2026 122(1): 1. For institutions deploying Artificial Intelligence or Machine Learning systems, testing must include evaluations for adversarial robustness, model drift, bias, and data poisoning.",
            questions: [
              "Control activity: AI/ML model testing. Has it been done and recorded?",
              "Does it apply here? Institutions deploying AI/ML systems; asked for every in-scope system.",
              "Who is accountable, and when? Model owner; independent validation or testing function / Not stated (Annexure H sets no AI/ML testing frequency)",
              "Is this gap present? Testing omits drift or data poisoning evaluations. If so: Complete the four required evaluation categories and document results with specialist review.",
              "Assessment limit: No timing stated. The prototype asks drift evaluation in production only (interpretation, F-20). Test quality is not assessed.",
            ],
            evidence_examples: [
              "Test reports covering each of the four evaluations",
              "Closure proof for a gap: Test reports covering adversarial robustness, drift, bias and data poisoning",
            ],
          },
          {
            title: "BOG-AI-065 Independent validation and periodic security testing",
            description:
              "Independent validation and security testing are required before deployment and at periodic intervals afterwards, set by the institution's risk assessment. The prototype asks for these through E02 (validation) and E09 (security testing). CISD 2026 122(2). Obligation: mandatory. NIST AI RMF: MS-1.3, MS-2.7. Interscope assessment: partially assessed.",
            order_no: 9,
            summary:
              "CISD 2026 122(2): 2. AI/ML models must undergo independent validation and security testing prior to deployment and at periodic intervals thereafter, in line with the institution’s risk assessment.",
            questions: [
              "Control activity: Validation and security testing. Has it been done and recorded?",
              "Does it apply here? Material change = Yes (else N/A, R-CHG-01) POA&M: from finding to closure A Plan of Action and Milestones is an Interscope remediation aid, not a document format mandated by the CISD provisions in this catalogue. It records the deficiency, evidence, corrective action, ownership and verification. Example: AI-005 — fictional transaction monitoring Finding Independent validation dated 15 March 2026 predates a material change dated 30 October 2026. Regulatory backing BOG-AI-014 / CISD 100(5); BOG-AI-037 / Annexure E 4(g)(iv); BOG-AI-065 / 122(2); change records BOG-AI-035. The conflict is calculated under the Interscope methodology, not quoted as a standalone regulatory rule. Evidence Validation report and approved change record with matching system and model version. Risk Validation may not reflect the changed model. Action Establish whether post-change independent validation occurred; arrange appropriate revalidation if needed and document residual risk and applicable approvals. Owner / resources Institution assigns accountable model owner and independent validation function. Milestones Confirm change scope; collect or complete validation; review results; obtain applicable approvals. Target date Set and approve using institutional risk process; no invented regulatory deadline. Closure proof Confirmed revalidation evidence linked to the changed version and applicable review/approval record. Closure decision Authorised reviewer verifies corrective action and evidence; preserve historical finding and audit trail. Evidence status reminder Reviewer-verified: assessor examined evidence and it matches. Unverified: reported but not examined. Missing: unavailable or cannot be produced. Conflicting: inconsistent or outdated. Not applicable and Not yet due follow approved rules. An uploaded document or AI extraction does not establish reviewer verification. Glossary for assessment teams RFI Regulated Financial Institution; confirm institutional applicability under the directive. Model inventory A maintained register of AI/ML systems and relevant metadata. Independent validation Evaluation by an appropriately independent function or party; for high-risk models Annexure E expressly excludes involvement in development. Residual risk Risk remaining after controls and mitigation are considered. Adversarial robustness Ability to withstand attempts to manipulate model behaviour. Counterfactual analysis Examining how a change in inputs or conditions could change a model outcome. Model drift Changes affecting model behaviour or performance over time. Data poisoning Manipulation of data intended to impair or influence model behaviour. Back-testing Evaluating model performance against historical data. Explainability Providing meaningful, justifiable reasons for a model outcome. Data lineage Traceable record of data origins, ownership and transformations. Kill switch Technical capability to immediately halt operation of an AI/ML system. Rollback Returning to an earlier version or state; distinct from immediately stopping operation. DPIA Data Privacy Impact Assessment; paragraph 99(2) covers all technology projects. SLA Service-level agreement specifying performance commitments. POA&M Plan of Action and Milestones, a structured corrective-action tracking record. Evidence provenance Traceable link from an assessment claim to its original source and version. Attestation Accountable human declaration about evidence or assessment inputs. Glossary definitions are explanatory aids, not substitute legal definitions. Consult Part XXI and the applicable source provisions. Sources and governance notes Primary source Bank of Ghana. Cyber & Information Security Directive (2026), March 2026. Source file: Cyber-Information-Security-Directive-2026-2.pdf. Reference URL recorded in workbook: https://www.bog.gov.gh/wp-content/uploads/2020/06/Cyber-Information-Security-Directive-2026.pdf Internal methodology Governance_Agent_Workbook_v0.7_reconciled.xlsx, Control Matrix, Coverage Matrix and E Checklist. Interscope Complete Review Pack; Step 47 baseline, M-v1.0 and R-v0.6. Review limitations The workbook records human verification of the full-text wording on 28 November 2026. The handbook uses those transcriptions and checks their referenced source pages. It does not establish independent regulatory or specialist sign-off. Where older workbook notes indicate uncertainty or pending review, they are retained as cautions; they do not negate the quoted source. The source comparison is a text check: 61 transcriptions matched normalised text on the cited PDF page(s); three span pages and one is explicitly abridged. The original PDF remains authoritative. This edition adds examples and plain-language aids only. The implementation, adequacy and POA&M examples are proposed, not mandatory requirements. No assessment rules, coverage designations or regulatory interpretations are amended by this handbook. Before institutional use, obtain independent regulatory methodology review, specialist legal/technical review where necessary and approval of the guidance library.",
              "Who is accountable, and when? Model owner; independent validator / Before deployment; periodic per the RFI's risk assessment.",
              "Is this gap present? Pre-deployment testing exists but no periodic schedule or later evidence is available. If so: Establish risk-based periodic independent validation and security testing and complete due reviews.",
              "Assessment limit: Whether 'independent' also qualifies security testing is unclear (F-19). Interval adequacy against the RFI's risk assessment is not tested. Evidence check crosswalk The 15 checks aggregate multiple control records. They are not a replacement for the full control catalogue. A reviewer must apply the current methodology and lifecycle rules. E01 Model inventory Inventory entry with the metadata in 100(4) and Annexure E 2(d). Both lists use 'such as' and differ, so a missing individual field is reported as interpretation; a missing entry is a gap. Control IDs / rules BOG-AI-013, 029 · R-INV-01.",
            ],
            evidence_examples: [
              "Pre-deployment and latest periodic validation and security test reports",
              "Closure proof for a gap: Risk-based schedule, pre-deployment and current validation/security test reports",
            ],
          },
        ],
      },
      {
        title: "Monitoring and logging",
        description:
          "Performance monitoring, thresholds, fallback, logging and audit trails. CISD 100(6), Annexure E 7(j)(ii) and (iii).",
        order_no: 10,
        items: [
          {
            title: "BOG-AI-015 Monitoring, thresholds and fallback",
            description:
              "Continuous monitoring of production models (drift, degradation, unexpected outputs, fairness violations, anomalies) is recommended ('should'); alerts on threshold breaches and a rollback OR kill-switch capability are mandatory ('must'). CISD 2026 100(6). Obligation: mixed. NIST AI RMF: MS-2.4, MG-2.4, MG-4.1. Interscope assessment: directly assessed.",
            order_no: 1,
            summary:
              "CISD 2026 100(6): 6. The RFI should implement continuous monitoring of AI/ML models in production, including detecting drift, performance degradation, unexpected outputs, fairness violations, or anomalous behaviour. Alerts must be triggered when thresholds are breached, and the RFI must have a rollback or a kill switch capability.",
            questions: [
              "Control activity: Confirm monitoring, thresholds and kill switch. Has it been done and recorded?",
              "Does it apply here? Models in production.",
              "Who is accountable, and when? Model owner; IT Ops / Continuous.",
              "Is this gap present? No alerts are triggered when performance falls below thresholds. If so: Define risk-based monitoring thresholds, test alerts and establish rollback or kill-switch capability; consider separate Annexure E kill-switch obligation.",
              "Assessment limit: Historical workbook note (not a new interpretation): Modal verbs for the alert and kill-switch parts not confirmed verbatim. Mixed 'should'/'must' within one paragraph. 122(1) (BOG-AI-064) makes drift evaluation a mandatory part of AI/ML testing (F-20).",
            ],
            evidence_examples: [
              "Monitoring dashboard",
              "Threshold definitions",
              "Kill-switch procedure and test record",
              "Closure proof for a gap: Monitoring evidence, threshold breach test and capability test",
            ],
          },
          {
            title: "BOG-AI-045 Comprehensive model logging",
            description:
              "Logging of four item types. CISD 2026 Annexure E 7(j)(ii). Obligation: mandatory. NIST AI RMF: MS-2.8, MG-4.1, MP-3.5. Interscope assessment: directly assessed.",
            order_no: 2,
            summary:
              "CISD 2026 Annexure E 7(j)(ii): ii. Comprehensive Logging: AI/ML systems must be configured to generate tamper-proof logs that record, at a minimum: 1. Model inputs and outputs for all significant transactions or decisions; 2. Version identifiers and timestamps for the model used; 3. Any manual overrides and the rationale for them; and 4. Events indicating model drift, retraining, or performance alerts.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? IT Ops / Per risk cycle.",
              "Is this gap present? Decision logs omit version identifiers or override rationale. If so: Configure tamper-proof logging of the four specified event categories.",
              "Assessment limit: Historical workbook note (not a new interpretation): Four items not listed in text obtained.",
            ],
            evidence_examples: [
              "Log samples",
              "Closure proof for a gap: Sample logs, configuration and integrity review",
            ],
          },
          {
            title: "BOG-AI-046 Audit trail retention",
            description:
              "Retain logs and audit trails securely for at least seven years, or longer if other regulations require, and make them readily accessible for regulatory inspection and forensic investigation. CISD 2026 Annexure E 7(j)(iii). Obligation: mandatory. NIST AI RMF: MS-2.8. Interscope assessment: directly assessed.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 7(j)(iii): iii. Audit Trails: Logs and audit trails must be retained securely for a minimum period of seven (7) years, or longer if required by other regulations, and must be readily accessible for regulatory inspection and forensic investigation.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Internal Audit / Per risk cycle.",
              "Is this gap present? Model decision logs are routinely deleted after one year. If so: Implement secure retention of at least seven years, or longer if applicable, with retrieval testing.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Audit trail extract",
              "Closure proof for a gap: Retention configuration and tested retrieval evidence",
            ],
          },
        ],
      },
      {
        title: "Security and resilience",
        description:
          "Adversarial defence, protection of model artifacts, failover and the kill switch. CISD Annexure E 5(h) and 8(k).",
        order_no: 11,
        items: [
          {
            title: "BOG-AI-038 Adversarial defence",
            description:
              "Defend against adversarial attacks. CISD 2026 Annexure E 5(h)(i). Obligation: mandatory. NIST AI RMF: MS-2.7. Interscope assessment: directly assessed.",
            order_no: 1,
            summary:
              "CISD 2026 Annexure E 5(h)(i): i. Adversarial Defence: The RFI shall implement controls to protect AI/ML models from adversarial attacks. This includes input sanitisation, adversarial training, and monitoring for anomalous queries or data manipulation attempts.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems; heavier for exposed or fraud-related models.",
              "Who is accountable, and when? CISO / Per risk cycle.",
              "Is this gap present? No safeguards are evidenced against malicious input manipulation. If so: Implement appropriate input sanitisation, adversarial training and anomalous-query monitoring with specialist review.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Adversarial test results",
              "Closure proof for a gap: Control configuration and defence test results",
            ],
          },
          {
            title: "BOG-AI-039 Protection of model artifacts",
            description:
              "Treat model weights, parameters and training data as critical information assets. Encrypt at rest and in transit and restrict access by least privilege with multi-factor authentication. CISD 2026 Annexure E 5(h)(ii). Obligation: mandatory. NIST AI RMF: MS-2.7. Interscope assessment: explanation only.",
            order_no: 2,
            summary:
              "CISD 2026 Annexure E 5(h)(ii): ii. Protection of Model Artifacts: Model weights, parameters, and training data shall be treated as critical information assets. They must be encrypted at rest and in transit, and access shall be restricted based on the principle of least privilege, enforced with multi-factor authentication.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? CISO / Per risk cycle.",
              "Is this gap present? Model weights are stored unencrypted or accessible without MFA. If so: Protect model artifacts using encryption, least privilege and MFA.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Access controls on model artifacts",
              "Closure proof for a gap: Configuration evidence and access review or security test",
            ],
          },
          {
            title: "BOG-AI-047 Backup, failover and fallback",
            description:
              "Maintain documented and tested backup, failover and fallback procedures for critical AI/ML systems, including switching quickly to a secondary model or manual rule-based process if the primary system fails or produces unreliable outputs. CISD 2026 Annexure E 8(k)(i). Obligation: mandatory. NIST AI RMF: GV-6.2, MG-2.1, MG-2.3. Interscope assessment: explanation only.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 8(k)(i): i. Backup and Failover: For critical AI/ML systems, the RFI shall maintain documented and tested backup, failover, and fallback procedures. This includes the ability to quickly switch to a secondary model or a manual, rule-based process if the primary AI system fails or produces unreliable outputs.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Production systems.",
              "Who is accountable, and when? IT Ops / Per risk cycle.",
              "Is this gap present? Critical model has no tested fallback to an alternative process. If so: Document and test backup, failover and fallback for critical systems.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "BCP / DR test",
              "Closure proof for a gap: Approved continuity procedure and successful test report",
            ],
          },
          {
            title: "BOG-AI-048 Technical kill switch",
            description:
              "A technical kill switch that can immediately halt the AI/ML system is mandatory. Rollback alone does not meet this provision (F-16). CISD 2026 Annexure E 8(k)(ii). Obligation: mandatory. NIST AI RMF: MG-2.4. Interscope assessment: directly assessed.",
            order_no: 4,
            summary:
              "CISD 2026 Annexure E 8(k)(ii): ii. Kill-Switch Capability: The RFI shall implement a technical capability (“kill-switch”) to immediately halt the operation of an AI/ML system if it is found to be malfunctioning, compromised, or producing demonstrably harmful outcomes.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Production systems.",
              "Who is accountable, and when? Model owner / Per risk cycle.",
              "Is this gap present? Staff can roll back a model but cannot immediately halt it. If so: Implement and test an immediate halt capability and escalation procedure.",
              "Assessment limit: Duplicates 100(6).",
            ],
            evidence_examples: [
              "Kill-switch procedure and test",
              "Closure proof for a gap: Technical configuration and witnessed kill-switch test",
            ],
          },
        ],
      },
      {
        title: "Fairness and customer outcomes",
        description:
          "Explainability to customers, bias mitigation, recourse and legal compliance. CISD Annexure E 7(j)(i) and 9(l).",
        order_no: 12,
        items: [
          {
            title: "BOG-AI-044 Meaningful customer explainability",
            description:
              "Ensure AI/ML decisions that materially affect customers can be explained clearly, meaningfully and justifiably. Use post-hoc explainability techniques such as SHAP or LIME for complex models. CISD 2026 Annexure E 7(j)(i). Obligation: mandatory. NIST AI RMF: MS-2.8, MS-2.9. Interscope assessment: directly assessed.",
            order_no: 1,
            summary:
              "CISD 2026 Annexure E 7(j)(i): i. Minimum Explainability: RFIs must ensure that decisions generated by AI/ML systems that materially affect customers can be explained in a clear, meaningful, and justifiable manner. For complex models, this shall be achieved through the use of post-hoc explainability techniques (e.g., SHAP, LIME) to identify key influencing variables.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems; critical where decisions materially affect customers.",
              "Who is accountable, and when? Model owner / Per risk cycle.",
              "Is this gap present? A credit decision cannot be meaningfully explained to a customer. If so: Develop and validate explanations; use appropriate post-hoc techniques for complex models.",
              'Assessment limit: Historical workbook note (not a new interpretation): Fragments "decisions generated by AI/ML systems that materially affect customers" and "significantly informed by an AI/ML system" were obtained from Annexure E but their exact sub-item is not pinned.',
            ],
            evidence_examples: [
              "Explanation method",
              "Sample explanations",
              "Closure proof for a gap: Representative explanations and specialist review of fidelity and clarity",
            ],
          },
          {
            title: "BOG-AI-050 Fairness and bias mitigation",
            description:
              "Test for and reduce bias; fairness metrics are reported to the AI Governance Committee, and if material bias is detected the model's use must be suspended. CISD 2026 Annexure E 9(l)(i). Obligation: mandatory. NIST AI RMF: MS-2.11. Interscope assessment: directly assessed.",
            order_no: 2,
            summary:
              "CISD 2026 Annexure E 9(l)(i): i. Bias Mitigation: The RFI shall proactively implement processes to detect, measure, and mitigate bias in AI/ML models. Fairness metrics must be defined, monitored, and reported to the AI Governance Committee. If material bias is detected, the model’s use must be suspended until effective mitigation is applied.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Systems making or informing decisions about people.",
              "Who is accountable, and when? Model Risk / Per risk cycle.",
              "Is this gap present? Material bias is detected but model use continues without effective mitigation. If so: Escalate, suspend use as required, mitigate bias and demonstrate effective remediation; define and report fairness metrics.",
              "Assessment limit: Historical workbook note (not a new interpretation): Protected characteristics for Ghana not specified in text obtained.",
            ],
            evidence_examples: [
              "Bias test results",
              "Closure proof for a gap: Suspension record, retest evidence and accountable approval under institutional process",
            ],
          },
          {
            title: "BOG-AI-051 Customer recourse and appeal",
            description:
              "Customers can challenge decisions that were made or significantly informed by AI/ML. CISD 2026 Annexure E 9(l)(ii). Obligation: mandatory. NIST AI RMF: MS-3.3, GV-5.2. Interscope assessment: directly assessed.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 9(l)(ii): ii. Customer Recourse: The RFI must establish and communicate clear mechanisms for customers to seek recourse and appeal decisions that were made or significantly informed by an AI/ML system.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? Customer-affecting decisions.",
              "Who is accountable, and when? Customer service; Compliance / Per risk cycle.",
              "Is this gap present? Customers cannot appeal decisions significantly informed by AI. If so: Establish and communicate an accessible recourse mechanism and test its operation.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "Complaint/appeal procedure",
              "Closure proof for a gap: Published recourse information and sample case handling",
            ],
          },
          {
            title: "BOG-AI-052 Applicable legal and regulatory compliance",
            description:
              "Comply with applicable laws and regulations. CISD 2026 Annexure E 9(l)(iii). Obligation: mandatory. NIST AI RMF: GV-1.1. Interscope assessment: specialist assessment required.",
            order_no: 4,
            summary:
              "CISD 2026 Annexure E 9(l)(iii): iii. Compliance: The RFI shall demonstrate, through its documentation and controls, that all AI/ ML systems are in full compliance with the Data Protection Act (Act 843), applicable consumer protection laws, anti-discrimination legislation, and all relevant provisions of this Directive.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? Compliance / Per risk cycle.",
              "Is this gap present? Model documentation contains no assessment of applicable consumer or privacy law. If so: Obtain specialist legal/compliance assessment and address applicable obligations.",
              "Assessment limit: Out-of-directive laws are outside this agent's scope.",
            ],
            evidence_examples: [
              "Compliance assessment",
              "Closure proof for a gap: Documented legal assessment and evidence of implemented controls",
            ],
          },
        ],
      },
      {
        title: "Incidents",
        description:
          "AI incident reporting, immediate notice of material AI incidents and AI incident response. CISD 100(7), 115(2), Annexure E 8(k)(iii).",
        order_no: 13,
        items: [
          {
            title: "BOG-AI-016 AI incident reporting",
            description:
              "AI/ML incidents (e.g. evasion attacks, data poisoning, harmful outputs) are reported to BoG under the Part VIII incident reporting rules, with model-specific detail. CISD 2026 100(7). Obligation: mandatory. NIST AI RMF: MG-4.3, GV-4.3. Interscope assessment: partially assessed.",
            order_no: 1,
            summary:
              "CISD 2026 100(7): 7. In any incident or breach involving an AI/ML model (e.g. model evasion attack, data poisoning, incorrect outputs causing financial or reputational losses), the RFI must report it to Bank of Ghana following the same incident reporting obligations outlined in PART VIII - CYBER RESPONSE with additional details about the model, affected data and mitigation measures taken.",
            questions: [
              "Control activity: Route AI incidents into the Part VIII process. Has it been done and recorded?",
              "Does it apply here? Any AI/ML incident.",
              "Who is accountable, and when? CISO / Per incident.",
              "Is this gap present? A model incident was recorded internally without assessing regulatory notification duties. If so: Integrate AI incidents into Part VIII reporting and determine whether notifications are required.",
              "Assessment limit: Part VIII timelines not reviewed in this pass.",
            ],
            evidence_examples: [
              "Incident register",
              "BoG notifications",
              "Closure proof for a gap: Incident record, reporting decision and applicable BoG correspondence",
            ],
          },
          {
            title: "BOG-AI-024 Immediate material AI incident notification",
            description:
              "Notify BoG immediately of any AI/ML incident that results in OR has the potential to result in: material financial loss; systemic bias or widespread customer harm; compromise of model integrity through adversarial attack; significant regulatory or legal action. This is the RFI's obligation; the agent only recommends internal escalation. CISD 2026 115(2). Obligation: mandatory. NIST AI RMF: MG-4.3, MG-2.3. Interscope assessment: partially assessed.",
            order_no: 2,
            summary:
              "CISD 2026 115(2): 2. In addition to the requirements of PART VIII - CYBER RESPONSE, an RFI shall notify the Bank of Ghana immediately of any AI/ML-specific incident that results in, or has the potential to result in: a. Material financial loss to the institution or its customers, b. Systemic bias or widespread customer harm, c. Compromise of the model’s integrity through adversarial attack (e.g., data poisoning, model theft), or d. Significant regulatory or legal action. Source transcription spans two pages; running headers and page breaks omitted.",
            questions: [
              "Control activity: Escalate qualifying incidents at once. Has it been done and recorded?",
              "Does it apply here? Any qualifying incident.",
              "Who is accountable, and when? CISO; Compliance / Per incident.",
              "Is this gap present? A potentially systemic bias incident is not promptly escalated for reporting. If so: Assess against 115(2) triggers and notify BoG immediately when required, alongside Part VIII obligations.",
              "Assessment limit: 'Immediately' is not defined in hours. Relation to Part VIII timelines unclear.",
            ],
            evidence_examples: [
              "Notification record with timestamp",
              "Closure proof for a gap: Timestamped notification and incident decision record",
            ],
          },
          {
            title: "BOG-AI-049 AI-specific incident response",
            description:
              "Incident response that covers AI failure modes. CISD 2026 Annexure E 8(k)(iii). Obligation: mandatory. NIST AI RMF: MG-2.3, MG-4.3. Interscope assessment: explanation only.",
            order_no: 3,
            summary:
              "CISD 2026 Annexure E 8(k)(iii): iii. AI-Specific Incident Response: The RFI’s incident response plan shall be updated to include specific procedures for AI/ML-related incidents, such as data poisoning attacks, model drift leading to widespread errors, or adversarial manipulation.",
            questions: [
              "Control activity: Compare the cited requirement with the relevant system records; verify scope, version, dates and evidence completeness against the quoted provision. Has it been done and recorded?",
              "Does it apply here? All systems.",
              "Who is accountable, and when? CISO / Per risk cycle.",
              "Is this gap present? Incident playbook does not cover data poisoning or model drift. If so: Add AI-specific incident scenarios, escalation and response procedures; exercise them.",
              "Assessment limit: Historical workbook note (not a new interpretation): Requirement text paraphrased; confirm against PDF.",
            ],
            evidence_examples: [
              "IR playbook with AI scenarios",
              "Closure proof for a gap: Approved playbook and exercise records",
            ],
          },
        ],
      },
      {
        title: "Reports",
        description: "Quarterly regulatory reporting to the Bank of Ghana. CISD 115(1).",
        order_no: 14,
        items: [
          {
            title: "BOG-AI-023 Quarterly regulatory reporting",
            description:
              "Quarterly report to Bank of Ghana with an inventory summary, material risk-profile changes and significant incidents. CISD 2026 115(1). Obligation: mandatory. NIST AI RMF: GV-1.1, MG-4.3. Interscope assessment: partially assessed.",
            order_no: 1,
            summary:
              "CISD 2026 115(1): 1. An RFI shall include in its quarterly cyber and information security report to the Bank of Ghana a summary of its AI/ML inventory, material changes to its AI/ML risk profile, and a high-level overview of any significant model incidents or failures.",
            questions: [
              "Control activity: Confirm quarterly BoG submissions include each item. Has it been done and recorded?",
              "Does it apply here? Institution level.",
              "Who is accountable, and when? Compliance / Quarterly.",
              "Is this gap present? Quarterly cyber report excludes the AI inventory summary. If so: Include the inventory summary, material risk-profile changes and significant incidents in the quarterly submission.",
              "Assessment limit: Historical workbook note (not a new interpretation): Submission format and deadline not in text obtained.",
            ],
            evidence_examples: [
              "BoG quarterly submissions with acknowledgement",
              "Closure proof for a gap: Submitted report and available acknowledgement",
            ],
          },
        ],
      },
    ],
  },
};

export default bogCisdAiSystemStructure;
