import { IUserManagementRepository } from "../../domain/repositories/user-management.repository";
import { EnterpriseListFiltersDto, PaginatedEnterprisesDto } from "../dto/enterprise-list-item.dto";
import { UserManagementDtoMapper } from "../mappers/user-management-dto.mapper";

import type { IUseCase } from "../../../../shared/application/base.usecase";

export class GetEnterpriseUseCase implements IUseCase<EnterpriseListFiltersDto, PaginatedEnterprisesDto> {
    constructor(
        private readonly userManagemantRepository : IUserManagementRepository
    ){}

    execute = async(filters :EnterpriseListFiltersDto) : Promise<PaginatedEnterprisesDto> => {
        const result = await this.userManagemantRepository.findEnterprises(filters);
        return UserManagementDtoMapper.toPaginatedEnterprisesDto(result);
    }
}