import customerSupport from '../assets/ai-agents/customer-support.svg'
import knowledgeResearch from '../assets/ai-agents/knowledge-research.svg'
import salesQualification from '../assets/ai-agents/sales-qualification.svg'
import documentIntelligence from '../assets/ai-agents/document-intelligence.svg'
import workflowAutomation from '../assets/ai-agents/workflow-automation.svg'
import dataReporting from '../assets/ai-agents/data-reporting.svg'
import marketingContent from '../assets/ai-agents/marketing-content.svg'
import recruitmentAssistant from '../assets/ai-agents/recruitment-assistant.svg'
import personalizedRecommendation from '../assets/ai-agents/personalized-recommendation.svg'
import conversationalProduct from '../assets/ai-agents/conversational-product.svg'

// Supporting claim for the AI agents section. It is only shown once
// `confirmed` is set to true after the figure has been approved.
export const agentWorkflowClaim = {
  text: 'Incaendo has worked on 100+ AI agent workflows.',
  confirmed: false,
}

// Representative agent concepts: illustrative capabilities that can be
// integrated into relevant products, not named deployments. `related` links
// a concept to a documented project only where the project material supports
// it (see src/data/projects.js).
export const aiAgents = [
  {
    id: 'customer-support',
    name: 'Customer support agent',
    capability: 'Customer experience',
    description:
      'Understands customer questions, retrieves relevant information, and helps resolve routine support requests, handing anything unusual to a person.',
    outcomes: [
      'Routine questions get a quicker first reply',
      'Answers are based on your approved information',
      'Support staff spend less time searching',
      'Unusual cases reach a person',
    ],
    image: customerSupport,
    alt: 'A support inbox where an agent drafts a reply to a damaged-order question, citing the returns policy and suggesting a next step.',
  },
  {
    id: 'knowledge-research',
    name: 'Knowledge & Research Agent',
    capability: 'Research',
    description:
      'Searches approved documents and knowledge sources to produce concise answers that link back to the passages they came from.',
    outcomes: [
      'Staff find information without opening many files',
      'Answers are short and easy to read',
      'Every answer links back to its source',
      'Only approved documents are searched',
    ],
    image: knowledgeResearch,
    alt: 'A knowledge search answering a question about contract approvals, with numbered citations to three source documents.',
  },
  {
    id: 'sales-qualification',
    name: 'Sales Qualification Agent',
    capability: 'Sales',
    description:
      'Organises incoming leads, summarises what each prospect needs, and helps sales teams decide which follow-ups to prioritise.',
    outcomes: [
      'Incoming leads stay organised in one place',
      'Each prospect’s needs are summarised',
      'Sales teams see which follow-up to do first',
      'Less time spent reading every enquiry',
    ],
    image: salesQualification,
    alt: 'A list of incoming enquiries with priority labels beside a lead summary of requirements and a follow-up button.',
  },
  {
    id: 'document-intelligence',
    name: 'Document Intelligence Agent',
    capability: 'Operations',
    description:
      'Extracts key details from business documents, checks them against expected formats, and routes uncertain values for review.',
    outcomes: [
      'Key details are picked out of documents for you',
      'Less manual typing and copying',
      'Values are checked against expected formats',
      'Anything uncertain goes to a person',
    ],
    image: documentIntelligence,
    alt: 'An invoice with highlighted fields beside an extraction panel showing confidence for each value and one field flagged for review.',
  },
  {
    id: 'workflow-automation',
    name: 'Workflow Automation Agent',
    capability: 'Operations',
    description:
      'Coordinates routine multi-step tasks across connected business systems, pausing for approval wherever a person should decide.',
    outcomes: [
      'Routine steps move forward on their own',
      'Work passes between systems with fewer handoffs',
      'People approve the decisions that matter',
      'Each step is recorded, so progress is visible',
    ],
    image: workflowAutomation,
    alt: 'A purchase-request workflow of connected steps, including a manager approval, with a run log of completed actions.',
  },
  {
    id: 'data-reporting',
    name: 'Data & Reporting Agent',
    capability: 'Decision support',
    description:
      'Summarises business data, highlights patterns worth a closer look, and helps teams understand what their operational reports are saying.',
    outcomes: [
      'Business data becomes a plain summary',
      'Patterns worth a closer look stand out',
      'Teams understand reports more quickly',
      'Less effort preparing recurring reports',
    ],
    image: dataReporting,
    alt: 'An operations dashboard with a weekly chart and an insight panel noting a regional trend worth checking.',
  },
  {
    id: 'marketing-content',
    name: 'Marketing Content Agent',
    capability: 'Marketing',
    description:
      'Helps create and adapt content from approved source material, keeping each version within the brand’s guidelines.',
    outcomes: [
      'New drafts start from approved material',
      'One message is adapted for several channels',
      'Content stays within brand guidelines',
      'Less repetitive rewriting for the team',
    ],
    image: marketingContent,
    alt: 'A campaign draft beside brand guidelines and versions of the content adapted for email, social, and web.',
  },
  {
    id: 'recruitment-assistant',
    name: 'Recruitment Assistant Agent',
    capability: 'People & hiring',
    description:
      'Analyses job descriptions, organises candidate information against clear criteria, and keeps structured hiring workflows moving.',
    outcomes: [
      'Candidate details are organised the same way',
      'Profiles are reviewed against clear criteria',
      'Hiring steps keep moving',
      'People still make the hiring decision',
    ],
    image: recruitmentAssistant,
    alt: 'A job description with highlighted requirements beside candidate cards showing structured requirement matches.',
  },
  {
    id: 'personalized-recommendation',
    name: 'Personalised Recommendation Agent',
    capability: 'Personalisation',
    description:
      'Uses stated preferences and available application data to suggest useful next actions or content, and explains why each was suggested.',
    related: {
      project: 'TOMO',
      note: 'TOMO is a conversational iOS app we built in London that helps people build healthy daily habits, with personalised suggestions and progress tracking.',
    },
    outcomes: [
      'Users get a useful next step',
      'Suggestions follow their stated preferences',
      'Each suggestion explains why it was made',
      'The app feels more relevant to each person',
    ],
    image: personalizedRecommendation,
    alt: 'A mobile app showing suggested activities based on saved preferences, with a panel explaining why a suggestion was made.',
  },
  {
    id: 'conversational-product',
    name: 'Conversational Product Agent',
    capability: 'Product experience',
    description:
      'Powers natural-language interactions inside web and mobile applications, helping people find features and complete tasks.',
    related: {
      project: 'Spritz',
      note: 'Spritz is a platform we built in London that lets people and businesses set up and work with AI agents for specific tasks.',
    },
    outcomes: [
      'Users ask in their own words',
      'Features are easier to find',
      'Tasks can be completed inside the app',
      'Less need to search menus or contact support',
    ],
    image: conversationalProduct,
    alt: 'An in-app assistant helping a customer change a delivery address by asking which order to update.',
  },
]
