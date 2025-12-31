import { Question, AssessmentCategory } from '@/types/assessment';

export const CATEGORY_LABELS: Record<AssessmentCategory, string> = {
  [AssessmentCategory.DATA_INFRASTRUCTURE]: 'Data Infrastructure & Management',
  [AssessmentCategory.TECHNOLOGY_TOOLS]: 'Technology & Tools',
  [AssessmentCategory.WORKFORCE_SKILLS]: 'Workforce Skills & Training',
  [AssessmentCategory.LEADERSHIP_STRATEGY]: 'Leadership & Strategy',
  [AssessmentCategory.COMPLIANCE_SECURITY]: 'Compliance & Security',
  [AssessmentCategory.PROCESS_AUTOMATION]: 'Process Automation Readiness',
  [AssessmentCategory.AI_USE_CASES]: 'AI Use Case Identification',
  [AssessmentCategory.AI_GOVERNANCE_ETHICS]: 'AI Governance & Responsible AI',
  [AssessmentCategory.CHANGE_MANAGEMENT]: 'Change Management & Culture',
  [AssessmentCategory.VENDOR_ECOSYSTEM]: 'Vendor & Partner Ecosystem',
};

export const CATEGORY_WEIGHTS: Record<AssessmentCategory, number> = {
  [AssessmentCategory.DATA_INFRASTRUCTURE]: 1.2,
  [AssessmentCategory.TECHNOLOGY_TOOLS]: 1.0,
  [AssessmentCategory.WORKFORCE_SKILLS]: 1.1,
  [AssessmentCategory.LEADERSHIP_STRATEGY]: 1.15,
  [AssessmentCategory.COMPLIANCE_SECURITY]: 1.3,
  [AssessmentCategory.PROCESS_AUTOMATION]: 0.95,
  [AssessmentCategory.AI_USE_CASES]: 1.0,
  [AssessmentCategory.AI_GOVERNANCE_ETHICS]: 1.25,
  [AssessmentCategory.CHANGE_MANAGEMENT]: 0.9,
  [AssessmentCategory.VENDOR_ECOSYSTEM]: 0.85,
};

export const questions: Question[] = [
  // ============================================
  // DATA INFRASTRUCTURE & MANAGEMENT (Q1-6)
  // ============================================
  {
    id: 'data-1',
    number: 1,
    category: AssessmentCategory.DATA_INFRASTRUCTURE,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.DATA_INFRASTRUCTURE],
    text: 'How does your organization currently store and manage contract-related data (proposals, past performance, pricing history)?',
    options: [
      { label: 'A', value: 1, description: 'Data is scattered across individual computers, email inboxes, and physical files with no central repository' },
      { label: 'B', value: 2, description: 'We have shared drives or basic cloud storage, but data is inconsistently organized with duplicate files' },
      { label: 'C', value: 3, description: 'We use a centralized document management system with folder structures and basic naming conventions' },
      { label: 'D', value: 4, description: 'We have an integrated knowledge management platform with metadata tagging, version control, and searchable archives' },
    ],
  },
  {
    id: 'data-2',
    number: 2,
    category: AssessmentCategory.DATA_INFRASTRUCTURE,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.DATA_INFRASTRUCTURE],
    text: 'How would you describe the quality and consistency of your structured data (employee records, contract databases, financial systems)?',
    options: [
      { label: 'A', value: 1, description: 'Data quality is poor with frequent errors, duplicates, and outdated information across systems' },
      { label: 'B', value: 2, description: 'Some data is accurate but formats vary across systems, requiring manual reconciliation' },
      { label: 'C', value: 3, description: 'Most critical data is standardized and regularly audited, with documented data entry procedures' },
      { label: 'D', value: 4, description: 'Enterprise-wide data governance with automated validation, single source of truth, and real-time data quality monitoring' },
    ],
  },
  {
    id: 'data-3',
    number: 3,
    category: AssessmentCategory.DATA_INFRASTRUCTURE,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.DATA_INFRASTRUCTURE],
    text: 'Can your organization integrate data across different business systems (CRM, financials, HR, contracts)?',
    options: [
      { label: 'A', value: 1, description: 'Systems are completely siloed; data must be manually re-entered between applications' },
      { label: 'B', value: 2, description: 'Limited integration exists through manual exports/imports or basic file sharing' },
      { label: 'C', value: 3, description: 'Key systems are connected through APIs or middleware with some automated data flows' },
      { label: 'D', value: 4, description: 'Fully integrated data ecosystem with real-time synchronization and unified reporting dashboards' },
    ],
  },
  {
    id: 'data-4',
    number: 4,
    category: AssessmentCategory.DATA_INFRASTRUCTURE,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.DATA_INFRASTRUCTURE],
    text: 'How does your organization handle data classification and labeling for different sensitivity levels (CUI, FOUO, public)?',
    helpText: 'Per NIST 800-171 and CMMC requirements for Controlled Unclassified Information handling',
    options: [
      { label: 'A', value: 1, description: 'No formal data classification system; sensitivity levels are not consistently identified' },
      { label: 'B', value: 2, description: 'Basic awareness of data sensitivity but classification is informal and inconsistent' },
      { label: 'C', value: 3, description: 'Documented data classification policy with training, but manual application of labels' },
      { label: 'D', value: 4, description: 'Automated data classification with DLP tools, clear CUI marking, and regular classification audits' },
    ],
  },
  {
    id: 'data-5',
    number: 5,
    category: AssessmentCategory.DATA_INFRASTRUCTURE,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.DATA_INFRASTRUCTURE],
    text: 'What is your organization\'s capability for data analytics and reporting?',
    options: [
      { label: 'A', value: 1, description: 'Limited to basic spreadsheet analysis; reports created manually on request' },
      { label: 'B', value: 2, description: 'Some standard reports exist but ad-hoc analysis requires significant manual effort' },
      { label: 'C', value: 3, description: 'Business intelligence tools provide dashboards and self-service reporting for key metrics' },
      { label: 'D', value: 4, description: 'Advanced analytics platform with predictive capabilities, automated insights, and data science support' },
    ],
  },
  {
    id: 'data-6',
    number: 6,
    category: AssessmentCategory.DATA_INFRASTRUCTURE,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.DATA_INFRASTRUCTURE],
    text: 'How prepared is your data infrastructure to support AI/ML model training and deployment?',
    options: [
      { label: 'A', value: 1, description: 'Data is not in a format suitable for AI/ML use; would require significant transformation' },
      { label: 'B', value: 2, description: 'Some data could be used for AI with substantial cleaning and preparation effort' },
      { label: 'C', value: 3, description: 'Core datasets are AI-ready with proper formatting, labeling, and accessibility' },
      { label: 'D', value: 4, description: 'Data pipelines designed for AI/ML with feature stores, data versioning, and MLOps practices' },
    ],
  },

  // ============================================
  // TECHNOLOGY & TOOLS (Q7-12)
  // ============================================
  {
    id: 'tech-1',
    number: 7,
    category: AssessmentCategory.TECHNOLOGY_TOOLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.TECHNOLOGY_TOOLS],
    text: 'What is your organization\'s current use of AI or machine learning tools?',
    options: [
      { label: 'A', value: 1, description: 'No AI tools in use; unfamiliar with available options for GovCon applications' },
      { label: 'B', value: 2, description: 'Using basic AI features embedded in existing software (spell check, email filtering) without intentional strategy' },
      { label: 'C', value: 3, description: 'Actively piloting AI tools for specific use cases (proposal writing assistance, data analysis, chatbots)' },
      { label: 'D', value: 4, description: 'AI tools integrated into core workflows with measured ROI, including GovCon-specific applications' },
    ],
  },
  {
    id: 'tech-2',
    number: 8,
    category: AssessmentCategory.TECHNOLOGY_TOOLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.TECHNOLOGY_TOOLS],
    text: 'How does your IT infrastructure support advanced analytics and AI workloads?',
    options: [
      { label: 'A', value: 1, description: 'Limited computing resources; primarily desktop-based with minimal cloud capability' },
      { label: 'B', value: 2, description: 'Basic cloud services in use but not configured for AI/ML workloads or large data processing' },
      { label: 'C', value: 3, description: 'Cloud infrastructure capable of supporting AI tools with appropriate compute and storage resources' },
      { label: 'D', value: 4, description: 'Scalable, enterprise-grade infrastructure with dedicated AI/ML environments and appropriate security controls' },
    ],
  },
  {
    id: 'tech-3',
    number: 9,
    category: AssessmentCategory.TECHNOLOGY_TOOLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.TECHNOLOGY_TOOLS],
    text: 'How mature is your organization\'s approach to evaluating and adopting new technology?',
    options: [
      { label: 'A', value: 1, description: 'Technology adoption is ad hoc, driven by individual preferences without formal evaluation' },
      { label: 'B', value: 2, description: 'Basic evaluation process exists but focuses primarily on cost with limited strategic alignment' },
      { label: 'C', value: 3, description: 'Structured evaluation framework considering security, compliance, integration, and business value' },
      { label: 'D', value: 4, description: 'Technology roadmap aligned with strategic goals, including AI-specific evaluation criteria and proof-of-concept processes' },
    ],
  },
  {
    id: 'tech-4',
    number: 10,
    category: AssessmentCategory.TECHNOLOGY_TOOLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.TECHNOLOGY_TOOLS],
    text: 'Does your organization use any Generative AI tools (ChatGPT, Claude, Copilot, etc.)?',
    options: [
      { label: 'A', value: 1, description: 'No usage of generative AI; may be actively blocked or prohibited' },
      { label: 'B', value: 2, description: 'Some employees use consumer AI tools informally without organizational guidance' },
      { label: 'C', value: 3, description: 'Approved enterprise AI tools available with usage policies and security controls' },
      { label: 'D', value: 4, description: 'Strategic deployment of generative AI with custom integrations, fine-tuning, and measured productivity gains' },
    ],
  },
  {
    id: 'tech-5',
    number: 11,
    category: AssessmentCategory.TECHNOLOGY_TOOLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.TECHNOLOGY_TOOLS],
    text: 'How does your organization approach API and integration capabilities for AI tools?',
    options: [
      { label: 'A', value: 1, description: 'No API strategy; systems cannot easily connect to external AI services' },
      { label: 'B', value: 2, description: 'Limited API usage with manual integration efforts for each new tool' },
      { label: 'C', value: 3, description: 'API-first approach with documented integration patterns and security standards' },
      { label: 'D', value: 4, description: 'Mature integration platform with AI-ready APIs, orchestration capabilities, and automated workflows' },
    ],
  },
  {
    id: 'tech-6',
    number: 12,
    category: AssessmentCategory.TECHNOLOGY_TOOLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.TECHNOLOGY_TOOLS],
    text: 'What is your organization\'s approach to low-code/no-code AI platforms for business users?',
    options: [
      { label: 'A', value: 1, description: 'Not aware of low-code AI options; all technology requires IT involvement' },
      { label: 'B', value: 2, description: 'Some awareness but no adoption of citizen developer or low-code AI tools' },
      { label: 'C', value: 3, description: 'Piloting low-code AI platforms with governance framework for business user development' },
      { label: 'D', value: 4, description: 'Established citizen developer program with low-code AI tools, training, and appropriate guardrails' },
    ],
  },

  // ============================================
  // WORKFORCE SKILLS & TRAINING (Q13-18)
  // ============================================
  {
    id: 'skills-1',
    number: 13,
    category: AssessmentCategory.WORKFORCE_SKILLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.WORKFORCE_SKILLS],
    text: 'What is the current level of AI literacy among your workforce?',
    options: [
      { label: 'A', value: 1, description: 'Most employees have little to no understanding of AI concepts or applications' },
      { label: 'B', value: 2, description: 'General awareness of AI exists but limited understanding of practical business applications' },
      { label: 'C', value: 3, description: 'Key staff understand AI fundamentals and can identify potential use cases in their domains' },
      { label: 'D', value: 4, description: 'Workforce has strong AI literacy with designated AI champions and specialists across departments' },
    ],
  },
  {
    id: 'skills-2',
    number: 14,
    category: AssessmentCategory.WORKFORCE_SKILLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.WORKFORCE_SKILLS],
    text: 'How does your organization approach AI-related training and skill development?',
    options: [
      { label: 'A', value: 1, description: 'No AI training programs; employees learn independently if at all' },
      { label: 'B', value: 2, description: 'Occasional training opportunities available but not structured or role-specific' },
      { label: 'C', value: 3, description: 'Defined AI training curriculum with role-based learning paths and allocated time for development' },
      { label: 'D', value: 4, description: 'Comprehensive AI upskilling program with certifications, hands-on labs, and career progression tied to AI competencies' },
    ],
  },
  {
    id: 'skills-3',
    number: 15,
    category: AssessmentCategory.WORKFORCE_SKILLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.WORKFORCE_SKILLS],
    text: 'How prepared is your proposal development team to leverage AI-assisted tools?',
    options: [
      { label: 'A', value: 1, description: 'Team is unfamiliar with AI writing or analysis tools and resistant to changing current processes' },
      { label: 'B', value: 2, description: 'Some interest exists but concerns about quality, compliance, and job security limit adoption' },
      { label: 'C', value: 3, description: 'Team actively experimenting with AI tools for drafting, research, and compliance checking with human oversight' },
      { label: 'D', value: 4, description: 'AI tools integrated into proposal workflow with documented processes, quality controls, and measurable efficiency gains' },
    ],
  },
  {
    id: 'skills-4',
    number: 16,
    category: AssessmentCategory.WORKFORCE_SKILLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.WORKFORCE_SKILLS],
    text: 'Does your organization have dedicated AI/ML technical expertise on staff?',
    options: [
      { label: 'A', value: 1, description: 'No employees with AI/ML technical skills; fully dependent on vendors for any AI work' },
      { label: 'B', value: 2, description: 'Some IT staff with basic understanding but no specialized AI/ML expertise' },
      { label: 'C', value: 3, description: 'One or more employees with AI/ML skills who can evaluate tools and manage implementations' },
      { label: 'D', value: 4, description: 'Dedicated AI team or practice with data scientists, ML engineers, and AI architects' },
    ],
  },
  {
    id: 'skills-5',
    number: 17,
    category: AssessmentCategory.WORKFORCE_SKILLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.WORKFORCE_SKILLS],
    text: 'How does your organization address AI-related prompt engineering and effective AI tool usage?',
    options: [
      { label: 'A', value: 1, description: 'No awareness of prompt engineering concepts or best practices' },
      { label: 'B', value: 2, description: 'Some employees experiment individually but no shared knowledge or standards' },
      { label: 'C', value: 3, description: 'Basic prompt engineering training provided with documented best practices' },
      { label: 'D', value: 4, description: 'Advanced prompt engineering program with prompt libraries, templates, and continuous optimization' },
    ],
  },
  {
    id: 'skills-6',
    number: 18,
    category: AssessmentCategory.WORKFORCE_SKILLS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.WORKFORCE_SKILLS],
    text: 'How does your workforce approach human-AI collaboration and oversight responsibilities?',
    helpText: 'Aligned with OMB M-24-10 requirements for meaningful human oversight of AI systems',
    options: [
      { label: 'A', value: 1, description: 'No framework for human-AI collaboration; unclear who is responsible for AI outputs' },
      { label: 'B', value: 2, description: 'General expectation that humans review AI outputs but no formal process' },
      { label: 'C', value: 3, description: 'Documented human oversight requirements with clear accountability for AI-assisted work' },
      { label: 'D', value: 4, description: 'Mature human-in-the-loop framework with defined roles, escalation paths, and quality assurance processes' },
    ],
  },

  // ============================================
  // LEADERSHIP & STRATEGY (Q19-24)
  // ============================================
  {
    id: 'strategy-1',
    number: 19,
    category: AssessmentCategory.LEADERSHIP_STRATEGY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.LEADERSHIP_STRATEGY],
    text: 'Does your organization have an AI strategy aligned with business objectives?',
    options: [
      { label: 'A', value: 1, description: 'No AI strategy exists; AI is not a current leadership priority' },
      { label: 'B', value: 2, description: 'Leadership acknowledges AI importance but no formal strategy or roadmap developed' },
      { label: 'C', value: 3, description: 'Documented AI strategy exists with identified use cases, budget allocation, and timeline' },
      { label: 'D', value: 4, description: 'AI strategy integrated into overall business plan with executive sponsorship, KPIs, and governance structure' },
    ],
  },
  {
    id: 'strategy-2',
    number: 20,
    category: AssessmentCategory.LEADERSHIP_STRATEGY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.LEADERSHIP_STRATEGY],
    text: 'How does leadership view AI in the context of your GovCon competitive positioning?',
    options: [
      { label: 'A', value: 1, description: 'AI is not considered relevant to our competitive positioning or service delivery' },
      { label: 'B', value: 2, description: 'Leadership sees AI as eventually important but not an immediate competitive factor' },
      { label: 'C', value: 3, description: 'Leadership actively exploring how AI can enhance proposal competitiveness and delivery efficiency' },
      { label: 'D', value: 4, description: 'AI capabilities positioned as key differentiator with investment in AI-enhanced solutions for government customers' },
    ],
  },
  {
    id: 'strategy-3',
    number: 21,
    category: AssessmentCategory.LEADERSHIP_STRATEGY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.LEADERSHIP_STRATEGY],
    text: 'How does your organization approach AI-related investment decisions?',
    options: [
      { label: 'A', value: 1, description: 'No budget allocated for AI initiatives; viewed as unnecessary expense' },
      { label: 'B', value: 2, description: 'Small discretionary budget available but AI competes with other IT priorities' },
      { label: 'C', value: 3, description: 'Dedicated AI budget with clear business case requirements and ROI expectations' },
      { label: 'D', value: 4, description: 'Strategic AI investment fund with multi-year planning, pilot programs, and scaling criteria' },
    ],
  },
  {
    id: 'strategy-4',
    number: 22,
    category: AssessmentCategory.LEADERSHIP_STRATEGY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.LEADERSHIP_STRATEGY],
    text: 'How informed is your leadership about federal AI policy and its implications for contractors?',
    helpText: 'Including Executive Order 14110, OMB M-24-10, and agency-specific AI guidance',
    options: [
      { label: 'A', value: 1, description: 'Leadership is not aware of federal AI policy developments' },
      { label: 'B', value: 2, description: 'General awareness that AI policy exists but limited understanding of contractor implications' },
      { label: 'C', value: 3, description: 'Leadership monitors key AI policy developments and discusses implications for the business' },
      { label: 'D', value: 4, description: 'Proactive engagement with federal AI policy including participation in industry groups and policy response preparation' },
    ],
  },
  {
    id: 'strategy-5',
    number: 23,
    category: AssessmentCategory.LEADERSHIP_STRATEGY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.LEADERSHIP_STRATEGY],
    text: 'Does your organization have executive-level accountability for AI initiatives?',
    options: [
      { label: 'A', value: 1, description: 'No executive owns AI initiatives; handled as one-off IT projects' },
      { label: 'B', value: 2, description: 'AI falls under general IT leadership without dedicated focus' },
      { label: 'C', value: 3, description: 'Designated executive sponsor for AI initiatives with regular reporting' },
      { label: 'D', value: 4, description: 'Chief AI Officer or equivalent role with board-level visibility and cross-functional authority' },
    ],
  },
  {
    id: 'strategy-6',
    number: 24,
    category: AssessmentCategory.LEADERSHIP_STRATEGY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.LEADERSHIP_STRATEGY],
    text: 'How does your organization measure and communicate AI initiative success?',
    options: [
      { label: 'A', value: 1, description: 'No metrics defined for AI initiatives; success is anecdotal' },
      { label: 'B', value: 2, description: 'Basic metrics tracked but not consistently measured or reported' },
      { label: 'C', value: 3, description: 'Defined KPIs for AI initiatives with regular measurement and leadership reporting' },
      { label: 'D', value: 4, description: 'Comprehensive AI value framework with business impact metrics, ROI tracking, and stakeholder dashboards' },
    ],
  },

  // ============================================
  // COMPLIANCE & SECURITY (Q25-32)
  // ============================================
  {
    id: 'compliance-1',
    number: 25,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'How does your organization currently address data security requirements for AI tool usage?',
    options: [
      { label: 'A', value: 1, description: 'No policies exist for AI tool usage; employees may use consumer AI tools with sensitive data' },
      { label: 'B', value: 2, description: 'Basic awareness of risks but no formal policies governing AI tool usage with government data' },
      { label: 'C', value: 3, description: 'Written policies restricting AI use with CUI/sensitive data; approved tool list maintained' },
      { label: 'D', value: 4, description: 'Comprehensive AI governance framework with data classification rules, approved tools, audit logging, and regular compliance reviews' },
    ],
  },
  {
    id: 'compliance-2',
    number: 26,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'What is your organization\'s CMMC (Cybersecurity Maturity Model Certification) readiness status?',
    options: [
      { label: 'A', value: 1, description: 'Unfamiliar with CMMC requirements or have not begun assessment' },
      { label: 'B', value: 2, description: 'Aware of CMMC requirements and conducting gap analysis' },
      { label: 'C', value: 3, description: 'Actively implementing controls for target CMMC level with documented SSP' },
      { label: 'D', value: 4, description: 'CMMC certified or assessment-ready with mature cybersecurity practices that can accommodate AI tools' },
    ],
  },
  {
    id: 'compliance-3',
    number: 27,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'How does your organization evaluate AI vendors and tools for FedRAMP and compliance alignment?',
    options: [
      { label: 'A', value: 1, description: 'Vendor compliance status not considered when selecting AI tools' },
      { label: 'B', value: 2, description: 'Basic awareness that FedRAMP matters but no formal verification process' },
      { label: 'C', value: 3, description: 'Require FedRAMP authorization or equivalent security documentation before AI tool procurement' },
      { label: 'D', value: 4, description: 'Rigorous vendor assessment process including FedRAMP status, SOC 2, data handling practices, and contract flow-down compliance' },
    ],
  },
  {
    id: 'compliance-4',
    number: 28,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'How does your organization address AI-specific security risks (prompt injection, data leakage, model manipulation)?',
    options: [
      { label: 'A', value: 1, description: 'Not aware of AI-specific security risks' },
      { label: 'B', value: 2, description: 'General awareness of risks but no specific controls or mitigations' },
      { label: 'C', value: 3, description: 'Documented AI security risks with initial controls and monitoring in place' },
      { label: 'D', value: 4, description: 'Comprehensive AI security program with threat modeling, defensive controls, testing, and incident response procedures' },
    ],
  },
  {
    id: 'compliance-5',
    number: 29,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'How familiar is your organization with OMB M-24-10 requirements for AI governance?',
    helpText: 'OMB Memorandum M-24-10 establishes government-wide policy for AI governance and risk management',
    options: [
      { label: 'A', value: 1, description: 'Not aware of OMB M-24-10 or its requirements for federal AI governance' },
      { label: 'B', value: 2, description: 'Aware of the memo but have not assessed its implications for our contracts' },
      { label: 'C', value: 3, description: 'Reviewed M-24-10 and identified relevant requirements affecting our work' },
      { label: 'D', value: 4, description: 'Fully aligned with M-24-10 requirements including AI impact assessments, risk management, and transparency obligations' },
    ],
  },
  {
    id: 'compliance-6',
    number: 30,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'If you work with DoD, how prepared is your organization for CDAO (Chief Digital and AI Office) requirements?',
    helpText: 'CDAO oversees DoD AI strategy and establishes standards for responsible AI implementation',
    options: [
      { label: 'A', value: 1, description: 'Not aware of CDAO or DoD-specific AI requirements' },
      { label: 'B', value: 2, description: 'Aware that DoD has AI-specific requirements but haven\'t assessed applicability' },
      { label: 'C', value: 3, description: 'Familiar with DoD AI Ethical Principles and RAI (Responsible AI) requirements, actively working toward compliance' },
      { label: 'D', value: 4, description: 'Fully prepared for DoD AI work with documented RAI practices, TEVV (Test, Evaluation, Verification, Validation) capabilities, and AI governance aligned to CDAO standards' },
    ],
  },
  {
    id: 'compliance-7',
    number: 31,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'How does your organization handle AI output verification and accuracy requirements for government deliverables?',
    options: [
      { label: 'A', value: 1, description: 'No process for verifying AI-generated content accuracy' },
      { label: 'B', value: 2, description: 'Informal review of AI outputs but no documented verification process' },
      { label: 'C', value: 3, description: 'Documented quality assurance process for AI-assisted deliverables with human review requirements' },
      { label: 'D', value: 4, description: 'Rigorous verification framework including automated fact-checking, source validation, and audit trails for AI-assisted work' },
    ],
  },
  {
    id: 'compliance-8',
    number: 32,
    category: AssessmentCategory.COMPLIANCE_SECURITY,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.COMPLIANCE_SECURITY],
    text: 'Does your organization have processes to disclose AI usage in proposals and deliverables when required?',
    helpText: 'Some agencies require disclosure of AI-assisted work in proposals and contract deliverables',
    options: [
      { label: 'A', value: 1, description: 'Not aware of AI disclosure requirements; no disclosure process exists' },
      { label: 'B', value: 2, description: 'Aware that disclosure may be required but no formal process' },
      { label: 'C', value: 3, description: 'Documented process for reviewing solicitations for AI disclosure requirements and responding appropriately' },
      { label: 'D', value: 4, description: 'Proactive AI transparency program with standard disclosure language, tracking of AI usage, and customer communication protocols' },
    ],
  },

  // ============================================
  // PROCESS AUTOMATION READINESS (Q33-37)
  // ============================================
  {
    id: 'process-1',
    number: 33,
    category: AssessmentCategory.PROCESS_AUTOMATION,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.PROCESS_AUTOMATION],
    text: 'How standardized and documented are your core business processes (proposals, contracts, project management)?',
    options: [
      { label: 'A', value: 1, description: 'Processes are informal and vary by project or person; minimal documentation exists' },
      { label: 'B', value: 2, description: 'Key processes documented but not consistently followed; significant variation exists' },
      { label: 'C', value: 3, description: 'Standardized processes with documented workflows, templates, and regular training' },
      { label: 'D', value: 4, description: 'Mature process management with continuous improvement, metrics tracking, and optimization ready for automation' },
    ],
  },
  {
    id: 'process-2',
    number: 34,
    category: AssessmentCategory.PROCESS_AUTOMATION,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.PROCESS_AUTOMATION],
    text: 'What is the current state of automation in your proposal development process?',
    options: [
      { label: 'A', value: 1, description: 'Entirely manual process using Word documents and email for collaboration' },
      { label: 'B', value: 2, description: 'Basic templates and shared drives reduce some manual effort' },
      { label: 'C', value: 3, description: 'Proposal management software automates workflow, compliance matrices, and team collaboration' },
      { label: 'D', value: 4, description: 'Integrated proposal automation with AI-assisted content generation, automated compliance checking, and knowledge reuse' },
    ],
  },
  {
    id: 'process-3',
    number: 35,
    category: AssessmentCategory.PROCESS_AUTOMATION,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.PROCESS_AUTOMATION],
    text: 'How does your organization identify and prioritize processes for automation or AI enhancement?',
    options: [
      { label: 'A', value: 1, description: 'No systematic approach; automation happens opportunistically if at all' },
      { label: 'B', value: 2, description: 'Informal identification based on employee complaints or obvious pain points' },
      { label: 'C', value: 3, description: 'Periodic process reviews to identify automation candidates based on time savings and error reduction' },
      { label: 'D', value: 4, description: 'Structured methodology assessing all processes for AI/automation potential with business case analysis and prioritized roadmap' },
    ],
  },
  {
    id: 'process-4',
    number: 36,
    category: AssessmentCategory.PROCESS_AUTOMATION,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.PROCESS_AUTOMATION],
    text: 'How mature is your organization\'s use of workflow automation tools (RPA, workflow engines)?',
    options: [
      { label: 'A', value: 1, description: 'No workflow automation tools in use; all processes are manual' },
      { label: 'B', value: 2, description: 'Basic automation like email rules or simple macros used by individuals' },
      { label: 'C', value: 3, description: 'Workflow automation platform deployed for key processes with IT support' },
      { label: 'D', value: 4, description: 'Enterprise automation program with RPA, intelligent automation, and citizen developer capabilities' },
    ],
  },
  {
    id: 'process-5',
    number: 37,
    category: AssessmentCategory.PROCESS_AUTOMATION,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.PROCESS_AUTOMATION],
    text: 'How does your organization handle exceptions and edge cases in automated processes?',
    options: [
      { label: 'A', value: 1, description: 'No automated processes exist to have exception handling' },
      { label: 'B', value: 2, description: 'Automation fails on exceptions requiring manual intervention without clear escalation' },
      { label: 'C', value: 3, description: 'Exception handling built into automations with clear human escalation paths' },
      { label: 'D', value: 4, description: 'Intelligent exception handling with ML-based routing, continuous learning, and minimal manual intervention' },
    ],
  },

  // ============================================
  // AI USE CASE IDENTIFICATION (Q38-42)
  // ============================================
  {
    id: 'usecase-1',
    number: 38,
    category: AssessmentCategory.AI_USE_CASES,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_USE_CASES],
    text: 'Has your organization identified specific AI use cases relevant to your GovCon operations?',
    options: [
      { label: 'A', value: 1, description: 'Have not considered specific AI applications for our business' },
      { label: 'B', value: 2, description: 'General awareness of AI possibilities but no specific use cases identified' },
      { label: 'C', value: 3, description: 'Documented list of potential AI use cases with preliminary feasibility assessment' },
      { label: 'D', value: 4, description: 'Prioritized AI use case portfolio with pilots underway, success metrics defined, and scaling plans' },
    ],
  },
  {
    id: 'usecase-2',
    number: 39,
    category: AssessmentCategory.AI_USE_CASES,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_USE_CASES],
    text: 'How is your organization preparing to deliver AI-enhanced services to government customers?',
    options: [
      { label: 'A', value: 1, description: 'Not considering AI as part of service delivery to customers' },
      { label: 'B', value: 2, description: 'Monitoring government AI initiatives but no plans to incorporate AI into offerings' },
      { label: 'C', value: 3, description: 'Developing AI capabilities that could enhance contract deliverables and proposal win themes' },
      { label: 'D', value: 4, description: 'Active AI practice area with government-ready solutions, qualified personnel, and AI-related past performance being developed' },
    ],
  },
  {
    id: 'usecase-3',
    number: 40,
    category: AssessmentCategory.AI_USE_CASES,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_USE_CASES],
    text: 'Has your organization identified opportunities to apply AI to contract management and compliance?',
    options: [
      { label: 'A', value: 1, description: 'Contract management is entirely manual with no AI consideration' },
      { label: 'B', value: 2, description: 'Aware AI could help with contract management but no specific plans' },
      { label: 'C', value: 3, description: 'Evaluating AI tools for contract analysis, obligation tracking, or compliance monitoring' },
      { label: 'D', value: 4, description: 'AI actively used for contract intelligence, risk identification, and automated compliance tracking' },
    ],
  },
  {
    id: 'usecase-4',
    number: 41,
    category: AssessmentCategory.AI_USE_CASES,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_USE_CASES],
    text: 'Is your organization exploring AI applications for business development and capture?',
    options: [
      { label: 'A', value: 1, description: 'Business development relies entirely on manual research and relationship management' },
      { label: 'B', value: 2, description: 'Using basic tools like GovWin or SAM.gov but no AI-enhanced capture processes' },
      { label: 'C', value: 3, description: 'Exploring AI for opportunity identification, competitor analysis, or win probability assessment' },
      { label: 'D', value: 4, description: 'AI integrated into capture process with predictive analytics, automated intelligence gathering, and data-driven bid decisions' },
    ],
  },
  {
    id: 'usecase-5',
    number: 42,
    category: AssessmentCategory.AI_USE_CASES,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_USE_CASES],
    text: 'How is your organization considering AI for talent management and workforce planning?',
    options: [
      { label: 'A', value: 1, description: 'HR and talent management are entirely traditional with no AI consideration' },
      { label: 'B', value: 2, description: 'Aware AI could enhance HR processes but no specific initiatives' },
      { label: 'C', value: 3, description: 'Exploring AI for recruiting, skills matching, or workforce analytics' },
      { label: 'D', value: 4, description: 'AI-powered talent management including predictive hiring, skills gap analysis, and intelligent workforce planning' },
    ],
  },

  // ============================================
  // AI GOVERNANCE & RESPONSIBLE AI (Q43-46)
  // ============================================
  {
    id: 'ethics-1',
    number: 43,
    category: AssessmentCategory.AI_GOVERNANCE_ETHICS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_GOVERNANCE_ETHICS],
    text: 'Does your organization have documented AI ethics principles or responsible AI guidelines?',
    helpText: 'Aligned with federal Responsible AI requirements and DoD AI Ethical Principles',
    options: [
      { label: 'A', value: 1, description: 'No AI ethics guidelines or responsible AI considerations documented' },
      { label: 'B', value: 2, description: 'General awareness of AI ethics issues but no formal organizational guidelines' },
      { label: 'C', value: 3, description: 'Documented AI ethics principles aligned with federal requirements and organizational values' },
      { label: 'D', value: 4, description: 'Comprehensive responsible AI program with ethics review board, impact assessments, and continuous monitoring' },
    ],
  },
  {
    id: 'ethics-2',
    number: 44,
    category: AssessmentCategory.AI_GOVERNANCE_ETHICS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_GOVERNANCE_ETHICS],
    text: 'How does your organization address AI bias and fairness in tools and outputs?',
    options: [
      { label: 'A', value: 1, description: 'AI bias not considered in tool selection or usage' },
      { label: 'B', value: 2, description: 'General awareness of AI bias risks but no specific mitigation measures' },
      { label: 'C', value: 3, description: 'Bias considerations included in AI tool evaluation with basic testing before deployment' },
      { label: 'D', value: 4, description: 'Systematic bias testing, fairness metrics, and ongoing monitoring with remediation processes' },
    ],
  },
  {
    id: 'ethics-3',
    number: 45,
    category: AssessmentCategory.AI_GOVERNANCE_ETHICS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_GOVERNANCE_ETHICS],
    text: 'Does your organization have an AI governance structure with clear decision rights?',
    options: [
      { label: 'A', value: 1, description: 'No AI governance structure; decisions made ad hoc by individuals' },
      { label: 'B', value: 2, description: 'AI decisions made by IT without formal cross-functional input' },
      { label: 'C', value: 3, description: 'Defined AI governance committee with representation from key stakeholders' },
      { label: 'D', value: 4, description: 'Mature AI governance with clear policies, decision frameworks, risk thresholds, and escalation procedures' },
    ],
  },
  {
    id: 'ethics-4',
    number: 46,
    category: AssessmentCategory.AI_GOVERNANCE_ETHICS,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.AI_GOVERNANCE_ETHICS],
    text: 'How does your organization approach AI risk management and impact assessment?',
    helpText: 'Per OMB M-24-10 requirements for AI impact assessments on rights-impacting and safety-impacting AI',
    options: [
      { label: 'A', value: 1, description: 'AI risks not formally assessed or managed' },
      { label: 'B', value: 2, description: 'Informal risk discussions but no structured assessment process' },
      { label: 'C', value: 3, description: 'AI risk assessment conducted for new AI initiatives with documented findings' },
      { label: 'D', value: 4, description: 'Enterprise AI risk framework integrated with overall risk management, including impact assessments and ongoing monitoring' },
    ],
  },

  // ============================================
  // CHANGE MANAGEMENT & CULTURE (Q47-49)
  // ============================================
  {
    id: 'change-1',
    number: 47,
    category: AssessmentCategory.CHANGE_MANAGEMENT,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.CHANGE_MANAGEMENT],
    text: 'How would you describe your organization\'s culture regarding technology adoption and innovation?',
    options: [
      { label: 'A', value: 1, description: 'Resistant to change; "we\'ve always done it this way" mentality prevails' },
      { label: 'B', value: 2, description: 'Open to change in principle but slow to adopt new technologies' },
      { label: 'C', value: 3, description: 'Generally supportive of innovation with pockets of early adopters' },
      { label: 'D', value: 4, description: 'Innovation culture with experimentation encouraged, failure tolerated, and continuous improvement expected' },
    ],
  },
  {
    id: 'change-2',
    number: 48,
    category: AssessmentCategory.CHANGE_MANAGEMENT,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.CHANGE_MANAGEMENT],
    text: 'How does your organization approach change management for new technology implementations?',
    options: [
      { label: 'A', value: 1, description: 'No formal change management; new tools deployed with minimal communication or training' },
      { label: 'B', value: 2, description: 'Basic communication about changes but limited structured change management' },
      { label: 'C', value: 3, description: 'Documented change management process with stakeholder engagement and training plans' },
      { label: 'D', value: 4, description: 'Mature change management capability with proven frameworks, change champions, and success metrics' },
    ],
  },
  {
    id: 'change-3',
    number: 49,
    category: AssessmentCategory.CHANGE_MANAGEMENT,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.CHANGE_MANAGEMENT],
    text: 'How do employees generally respond to AI-related initiatives in your organization?',
    options: [
      { label: 'A', value: 1, description: 'Significant fear and resistance; concerns about job displacement dominate' },
      { label: 'B', value: 2, description: 'Mixed reactions with some skepticism and uncertainty about AI\'s role' },
      { label: 'C', value: 3, description: 'Generally positive with understanding that AI augments rather than replaces jobs' },
      { label: 'D', value: 4, description: 'Enthusiastic adoption with employees actively seeking AI tools to enhance their work' },
    ],
  },

  // ============================================
  // VENDOR & PARTNER ECOSYSTEM (Q50)
  // ============================================
  {
    id: 'vendor-1',
    number: 50,
    category: AssessmentCategory.VENDOR_ECOSYSTEM,
    categoryLabel: CATEGORY_LABELS[AssessmentCategory.VENDOR_ECOSYSTEM],
    text: 'How does your organization evaluate and manage AI vendor relationships?',
    options: [
      { label: 'A', value: 1, description: 'No AI vendor relationships or evaluation criteria for AI providers' },
      { label: 'B', value: 2, description: 'Ad hoc vendor relationships without AI-specific evaluation criteria' },
      { label: 'C', value: 3, description: 'Structured vendor evaluation including AI capabilities, security, and compliance requirements' },
      { label: 'D', value: 4, description: 'Strategic AI partner ecosystem with joint innovation, deep integrations, and collaborative roadmaps' },
    ],
  },
];

export const TOTAL_QUESTIONS = questions.length;
