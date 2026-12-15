export interface CustomerProfileEntity {
  name: string;
  email: string;
  phone: string | null;
  phoneVerified: boolean;
  createdAt: Date;
  profilePictureKey: string | null;
}

export interface UpdatedCustomerProfileData {
  name: string;
}
