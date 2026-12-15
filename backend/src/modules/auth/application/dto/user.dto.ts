import { UserRole, UserStatus } from "../../domain/entities/user.entity";

export interface AuthUserDto {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string | null;
  phoneVerified: boolean;
  profilePictureUrl?: string | null;
}

export interface CreatedEnterpriseDto {
  enterprise: {
    id: string;
    name: string;
  };
  data: {
    id: string;
    name: string;
    email: string;
    status: UserStatus;
    role: string;
  };
}

