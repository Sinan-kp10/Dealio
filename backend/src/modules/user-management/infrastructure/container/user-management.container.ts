import { S3StorageService } from "../../../../infrastructure/storage/s3/s3-storage.service"
import { GetCustomerUseCase } from "../../application/use-cases/get-customer.use-case"
import { GetCustomerDetailsUseCase } from "../../application/use-cases/get-customer-details.use-case"
import { SuspendAccountUseCase } from "../../application/use-cases/suspend-account.use-case"
import { ReactivateAccountUseCase } from "../../application/use-cases/reactivate-account.use-case"
import { UserManagementController } from "../../presentation/controllers/user-management.controller"
import { GetEnterpriseUseCase } from "../../application/use-cases/get-enterprise.use-case"
import { GetEnterpriseDetailsUseCase } from "../../application/use-cases/get-enterprise-details.use-case"
import { PrismaUserManagementRepository } from "../repositories/prisma-user-management.repository"


const userManagementRepository = new PrismaUserManagementRepository()
const storageService = new S3StorageService()
const getUsersUseCase = new GetCustomerUseCase(userManagementRepository)
const getEnterpriseUseCase = new GetEnterpriseUseCase(userManagementRepository)

const suspendAccountUseCase = new SuspendAccountUseCase(userManagementRepository)
const reactivateAccountUseCase = new ReactivateAccountUseCase(userManagementRepository)
const getEnterpriseDetailsUseCase = new GetEnterpriseDetailsUseCase(userManagementRepository, storageService)
const getCustomerDetailsUseCase = new GetCustomerDetailsUseCase(userManagementRepository, storageService)

export const userManagementController = new UserManagementController(
    getUsersUseCase,
    getEnterpriseUseCase,
    suspendAccountUseCase,
    reactivateAccountUseCase,
    getEnterpriseDetailsUseCase,
    getCustomerDetailsUseCase
)

