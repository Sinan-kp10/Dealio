import { IEnterpriseRepository } from "../../domain/repositories/enterprise.repository";
import { CreatedEnterpriseDto } from "../dto/user.dto";
import { AuthDtoMapper } from "../mappers/auth-dto.mapper";
import type { IOtpService } from "../../../../shared/interfaces/IOtpService";
import { BadRequestError, ConflictError } from "../../../../shared/errors/app-error";
import { EnterpriseRegistrationData } from "../dto/register-enterprise.dto";
import { VerifyOtpDto } from "../dto/verify-otp.dto";
import type { IUseCase } from "../../../../shared/application/base.usecase";

export class VerifyEnterpriseOtpuseCase implements IUseCase<VerifyOtpDto, CreatedEnterpriseDto> {
    constructor(
        private readonly enterpriseRepository : IEnterpriseRepository,
        private readonly otpService : IOtpService
    ){}

    execute = async (input : VerifyOtpDto): Promise<CreatedEnterpriseDto> => {
        const normalizedEmail = input.email.trim().toLowerCase();

        const result = await this.otpService.verify(normalizedEmail, input.otp);

        if (result === "invalid") {
            throw new BadRequestError("Invalid OTP. Please try again.", "otp");
        }

        if(result === "expired"){
            throw new BadRequestError("OTP has expired. Please request a new one.", "otp")
        }

        const registrationData = await this.otpService.getRegistrationData<EnterpriseRegistrationData>(normalizedEmail)
        if (!registrationData) {
            throw new BadRequestError("Registration data has expired. Please sign up again.")
        }

        const existingUser = await this.enterpriseRepository.findUserByEmail(normalizedEmail)
        if (existingUser) {
            await this.otpService.delete(normalizedEmail);
            throw new ConflictError("Email is already registered");
        }

        if (registrationData.phone) {
            const phone = registrationData.phone.trim();
            const phoneVerified = await this.enterpriseRepository.isPhoneVerified(phone);
            if (phoneVerified) {
                await this.otpService.delete(normalizedEmail);
                throw new ConflictError("Phone number is already registered and verified", "phone");
            }
        }

        const created = await this.enterpriseRepository.create({
            enterpriseName: registrationData.enterpriseName.trim(),
            contactPersonName: registrationData.contactPersonName.trim(),
            email : normalizedEmail,
            passwordHash : registrationData.passwordHash,
            phone: registrationData.phone.trim(),
            role: "ENTERPRISE_MANAGER",
            emailVerified: true,
        });

        return AuthDtoMapper.toCreatedEnterpriseDto(created);
    };
}
