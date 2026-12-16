export interface ActiveKycEntity {
  id: string;
  businessType: string;
  fullLegalName: string;
  documentType: string;
  documentStorageKey: string;
  documentUrl?: string | null;
  verifiedAt: Date | null;
}

export interface KycRequestEntity extends ActiveKycEntity {
  status: string;
  rejectionReason: string | null;
}

export interface SaveEnterpriseKycRequestData {
  businessType: string;
  fullLegalName: string;
  documentType: string;
  documentStorageKey: string;
}
