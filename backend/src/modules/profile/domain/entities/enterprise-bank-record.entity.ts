export interface ActiveBankRecordEntity {
  id: string;
  accountHolderName: string;
  bankAccountNumber: string;
  ifscCode: string;
  accountType: string;
  upiId: string | null;
  verifiedAt: Date | null;
}

export interface BankRecordRequestEntity extends ActiveBankRecordEntity {
  status: string;
  rejectionReason: string | null;
}

export interface SaveEnterpriseBankRecordRequestData {
  accountHolderName: string;
  bankAccountNumber: string;
  ifscCode: string;
  accountType: string;
  upiId: string;
}
