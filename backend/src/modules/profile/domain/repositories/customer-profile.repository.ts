import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {CustomerProfileEntity,UpdatedCustomerProfileData} from "../entities/customer-profile.entity";

export interface ICustomerProfileRepository extends IBaseRepository<CustomerProfileEntity> {
  findCustomerProfile(userId: string): Promise<CustomerProfileEntity | null>;
  updateCustomerProfile(userId: string, data: UpdatedCustomerProfileData): Promise<UpdatedCustomerProfileData>;
}
