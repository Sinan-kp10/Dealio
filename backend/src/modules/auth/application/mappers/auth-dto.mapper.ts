import { SafeUser } from "../../domain/entities/user.entity";
import { CreatedEnterpriseResult } from "../../domain/repositories/enterprise.repository";
import { AuthUserDto, CreatedEnterpriseDto } from "../dto/user.dto";

export class AuthDtoMapper {
    static toAuthUserDto(user: SafeUser, profilePictureUrl?: string | null): AuthUserDto {
        const dto: AuthUserDto = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            phone: user.phone,
            phoneVerified: user.phone_verified ?? false,
        };

        if (profilePictureUrl !== undefined) {
            dto.profilePictureUrl = profilePictureUrl;
        }

        return dto;
    }

    static toCreatedEnterpriseDto(created: CreatedEnterpriseResult): CreatedEnterpriseDto {
        return {
            enterprise: {
                id: created.enterprise.id,
                name: created.enterprise.name,
            },
            data: {
                id: created.data.id,
                name: created.data.name,
                email: created.data.email,
                status: created.data.status,
                role: created.data.role,
            },
        };
    }
}
