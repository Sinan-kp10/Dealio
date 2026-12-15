import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type {
    CustomerProfileEntity,
    UpdatedCustomerProfileData,
} from "../../domain/entities/customer-profile.entity";
import { ICustomerProfileRepository } from "../../domain/repositories/customer-profile.repository";
import { CustomerProfileMapper, customerProfileSelect } from "../mapper/customer-profile.mapper";


export class PrismaCustomerProfileRepository implements ICustomerProfileRepository {

    findById = async (id: string): Promise<CustomerProfileEntity | null> => {
        const user = await prisma.users.findUnique({
            where: {id: id},
            select: customerProfileSelect,
        });

        return user ? CustomerProfileMapper.toEntity(user) : null;
    };

    findCustomerProfile = async (userId: string): Promise<CustomerProfileEntity | null> => {
        const user = await prisma.users.findFirst({
            where: {
                id: userId,
            },
            select: customerProfileSelect,
        });

        return user ? CustomerProfileMapper.toEntity(user) : null;
    };

    updateCustomerProfile = async (userId: string, data: UpdatedCustomerProfileData): Promise<UpdatedCustomerProfileData> => {
        await prisma.users.update({
            where: { id: userId },
            data: { name: data.name },
        });

        return data;
    };
}
