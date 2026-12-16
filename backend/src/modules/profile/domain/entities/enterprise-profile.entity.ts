export type VerificationStatusType = "PENDING" | "VERIFIED" | "REQUIRED" | "REJECTED";

export interface EnterpriseUserEntity {
  userId: string;
  enterpriseId: string;
}

export interface EnterpriseProfileEntity {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  phoneVerified: boolean;
  profilePictureKey: string | null;
  enterpriseId: string;
  enterpriseName: string;
  description: string | null;
  status: string;
  category: { id: string; name: string } | null;
  subcategories: { id: string; name: string }[];
  kycStatus: VerificationStatusType;
  bankRecordStatus: VerificationStatusType;
}

export interface UpdatedEnterpriseDetailsData {
  enterpriseName?: string;
  contactPerson?: string;
  categoryId?: string;
  description?: string | null;
  subcategoryIds?: string[];
}
