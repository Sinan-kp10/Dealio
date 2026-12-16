import { Prisma } from "../../../../../generated/prisma/client";
import type { CustomerProfileEntity } from "../../domain/entities/customer-profile.entity.js";

export const customerProfileSelect = {
  name: true,
  email: true,
  phone: true,
  phone_verified: true,
  created_at: true,
  profile_picture_key: true,
} satisfies Prisma.usersSelect;

export type CustomerProfileRecord = Prisma.usersGetPayload<{ select: typeof customerProfileSelect }>;

export class CustomerProfileMapper {
  static toEntity(user: CustomerProfileRecord): CustomerProfileEntity {
    return {
      name: user.name,
      email: user.email,
      phone: user.phone,
      phoneVerified: user.phone_verified,
      createdAt: user.created_at,
      profilePictureKey: user.profile_picture_key,
    };
  }
}
