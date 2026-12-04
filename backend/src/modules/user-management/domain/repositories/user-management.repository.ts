import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type { CustomerListFiltersDto, CustomerListItemDto, PaginatedCustomerDto } from "../../application/dto/customer-list-item.dto";
import { CustomerDetailsResponseDto } from "../../application/dto/customer-details.dto";
import { EnterpriseDetailsResponseDto } from "../../application/dto/enterprise-details.dto";
import { EnterpriseListFiltersDto, PaginatedEnterprisesDto } from "../../application/dto/enterprise-list-item.dto";

export interface IUserManagementRepository extends IBaseRepository<CustomerListItemDto> {
  findCustomers(filters: CustomerListFiltersDto): Promise<PaginatedCustomerDto>;
  findEnterprises(filters: EnterpriseListFiltersDto): Promise<PaginatedEnterprisesDto>;
  findCustomerDetailsById(customerId: string): Promise<CustomerDetailsResponseDto | null>;
  findEnterpriseDetailsById(enterpriseId: string): Promise<EnterpriseDetailsResponseDto | null>;
  suspendAccount(accountId: string, reason: string): Promise<void>;
  reactivateAccount(accountId: string): Promise<void>;
}
