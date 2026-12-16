import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IStorageService } from "../../../../shared/interfaces/IStorageService";
import { IUserManagementRepository } from "../../domain/repositories/user-management.repository";
import { UserManagementDtoMapper } from "../mappers/user-management-dto.mapper";
import { EnterpriseDetailsResponseDto } from "../dto/enterprise-details.dto";

export class GetEnterpriseDetailsUseCase implements IUseCase<string, EnterpriseDetailsResponseDto> {
    constructor(
        private readonly userManagementRepository: IUserManagementRepository,
        private readonly storageService: IStorageService
    ) {}

    execute = async (enterpriseId: string): Promise<EnterpriseDetailsResponseDto> => {
        const enterprise = await this.userManagementRepository.findEnterpriseDetailsById(enterpriseId);

        if (!enterprise) {
            throw new NotFoundError("Enterprise not found");
        }

        if (enterprise.avatarUrl) {
            enterprise.avatarUrl = await this.storageService.getFileUrl(enterprise.avatarUrl);
        }

        if (enterprise.kyc.documentUrl) {
            enterprise.kyc.documentUrl = await this.storageService.getFileUrl(enterprise.kyc.documentUrl);
        }

        return UserManagementDtoMapper.toEnterpriseDetailsDto(enterprise);
    };
}
