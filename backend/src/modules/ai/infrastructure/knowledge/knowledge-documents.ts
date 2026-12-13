import { ai_knowledge_role } from "../../../../../generated/prisma/enums";

interface KnowledgeDocument {
  key: string;
  fileName: string;
  allowedRoles: ai_knowledge_role[];
}

export const KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  {
    key: "platform-knowledge",
    fileName: "platform-knowledge.md",
    allowedRoles: [
      ai_knowledge_role.CUSTOMER,
      ai_knowledge_role.ENTERPRISE_MANAGER,
    ],
  },
  {
    key: "customer-guidance",
    fileName: "customer-guidance.md",
    allowedRoles: [ai_knowledge_role.CUSTOMER],
  },
  {
    key: "enterprise-guidance",
    fileName: "enterprise-guidance.md",
    allowedRoles: [ai_knowledge_role.ENTERPRISE_MANAGER],
  },
  {
    key: "privacy-policy",
    fileName: "privacy-policy.md",
    allowedRoles: [
      ai_knowledge_role.CUSTOMER,
      ai_knowledge_role.ENTERPRISE_MANAGER,
    ],
  },
  {
    key: "terms-and-conditions",
    fileName: "terms-and-conditions.md",
    allowedRoles: [
      ai_knowledge_role.CUSTOMER,
      ai_knowledge_role.ENTERPRISE_MANAGER,
    ],
  },
];