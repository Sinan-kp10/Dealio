import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {
  CustomerDetailsEntity,
  CustomerListFiltersData,
  CustomerListItemEntity,
  EnterpriseDetailsEntity,
  EnterpriseListFiltersData,
  PaginatedCustomerEntity,
  PaginatedEnterprisesEntity,
} from "../entities/user-management.entity";

export interface IUserManagementRepository extends IBaseRepository<CustomerListItemEntity> {
  findCustomers(filters: CustomerListFiltersData): Promise<PaginatedCustomerEntity>;
  findEnterprises(filters: EnterpriseListFiltersData): Promise<PaginatedEnterprisesEntity>;
  findCustomerDetailsById(customerId: string): Promise<CustomerDetailsEntity | null>;
  findEnterpriseDetailsById(enterpriseId: string): Promise<EnterpriseDetailsEntity | null>;
  suspendAccount(accountId: string, reason: string): Promise<void>;
  reactivateAccount(accountId: string): Promise<void>;
}
