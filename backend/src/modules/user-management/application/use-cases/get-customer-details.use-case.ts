import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IUserManagementRepository } from "../../domain/repositories/user-management.repository";
import { CustomerDetailsResponseDto } from "../dto/customer-details.dto";

export class GetCustomerDetailsUseCase implements IUseCase<string, CustomerDetailsResponseDto> {
    constructor(private readonly userManagementRepository: IUserManagementRepository) {}

    execute = async (customerId: string): Promise<CustomerDetailsResponseDto> => {
        const customer = await this.userManagementRepository.findCustomerDetailsById(customerId);

        if (!customer) {
            throw new NotFoundError("Customer not found");
        }

        return customer;
    };
}
