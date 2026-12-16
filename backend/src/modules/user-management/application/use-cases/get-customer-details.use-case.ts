import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IStorageService } from "../../../../shared/interfaces/IStorageService";
import { IUserManagementRepository } from "../../domain/repositories/user-management.repository";
import { UserManagementDtoMapper } from "../mappers/user-management-dto.mapper";
import { CustomerDetailsResponseDto } from "../dto/customer-details.dto";

export class GetCustomerDetailsUseCase implements IUseCase<string, CustomerDetailsResponseDto> {
    constructor(
        private readonly userManagementRepository: IUserManagementRepository,
        private readonly storageService: IStorageService
    ) {}

    execute = async (customerId: string): Promise<CustomerDetailsResponseDto> => {
        const customer = await this.userManagementRepository.findCustomerDetailsById(customerId);

        if (!customer) {
            throw new NotFoundError("Customer not found");
        }

        if (customer.avatarUrl) {
            customer.avatarUrl = await this.storageService.getFileUrl(customer.avatarUrl);
        }

        return UserManagementDtoMapper.toCustomerDetailsDto(customer);
    };
}
