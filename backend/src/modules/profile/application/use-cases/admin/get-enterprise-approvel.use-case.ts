import { IUseCase } from "../../../../../shared/application/base.usecase.js";
import { IProfileVerficationRepository } from "../../../domain/repositories/profile-verification.repository.js";
import {PaginatedPendingEnterprisesDto,PendingEnterpriseFiltersDto,} from "../../dto/profile-verification.dto.js";
import { ProfileDtoMapper } from "../../mappers/profile-dto.mapper.js";

export class GetEnterpriseApprovalUseCase implements IUseCase<PendingEnterpriseFiltersDto, PaginatedPendingEnterprisesDto> {
    constructor(
        private readonly profileVerificationRepository: IProfileVerficationRepository
    ) {}

    execute = async (filters: PendingEnterpriseFiltersDto): Promise<PaginatedPendingEnterprisesDto> => {
        const result = await this.profileVerificationRepository.pendingEnterprises(filters);
        return ProfileDtoMapper.toPaginatedPendingEnterprisesDto(result);
    };
}
