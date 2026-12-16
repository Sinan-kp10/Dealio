import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type {EnterpriseProfileEntity, UpdatedEnterpriseDetailsData} from "../../domain/entities/enterprise-profile.entity";
import { IEnterpriseProfileRepository } from "../../domain/repositories/enterprise-profile.repository";
import { EnterpriseProfileMapper, enterpriseProfileSelect } from "../mapper/enterprise-profile.mapper";

export class PrismaEnterpriseProfileRepository implements IEnterpriseProfileRepository {

    findById = async (id: string): Promise<EnterpriseProfileEntity | null> => {
        const user = await prisma.users.findUnique({
            where: { id },
            select: enterpriseProfileSelect,
        });

        return user ? EnterpriseProfileMapper.toEntity(user) : null;
    };

    findEnterpriseProfile = async (id: string): Promise<EnterpriseProfileEntity | null> => {
        const user = await prisma.users.findUnique({
            where: { id },
            select: enterpriseProfileSelect,
        });

        return user ? EnterpriseProfileMapper.toEntity(user) : null;
    };

    updateEnterpriseDetails = async (userId: string, enterpriseId: string, data: UpdatedEnterpriseDetailsData): Promise<EnterpriseProfileEntity> => {
        return await prisma.$transaction(async (tx) => {
            if (data.contactPerson) {
                await tx.users.update({
                    where: { id: userId },
                    data: { name: data.contactPerson },
                });
            }

            if (enterpriseId) {
                await tx.enterprises.update({
                    where: { id: enterpriseId },
                    data: {
                        enterprise_name: data.enterpriseName,
                        category_id: data.categoryId,
                        description: data.description,
                    },
                });

                if (data.subcategoryIds) {
                    await tx.enterprise_subcategories.deleteMany({
                        where: { enterprise_id: enterpriseId },
                    });

                    if (data.subcategoryIds.length > 0) {
                        await tx.enterprise_subcategories.createMany({
                            data: data.subcategoryIds.map((subcategoryId) => ({
                                enterprise_id: enterpriseId,
                                subcategory_id: subcategoryId,
                            })),
                        });
                    }
                }
            }

            const updatedUser = await tx.users.findUniqueOrThrow({
                where: { id: userId },
                select: enterpriseProfileSelect,
            });

            return EnterpriseProfileMapper.toEntity(updatedUser);
        });
    };
}
