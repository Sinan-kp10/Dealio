import { IUseCase } from "../../../../shared/application/base.usecase";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";
import { PlatformSettingsDto } from "../dto/platform-settings.dto";
import { PlatformSettingsMapper } from "../mappers/platform-settings.mapper";

export class GetPlatformSettingsUseCase implements IUseCase<void, PlatformSettingsDto> {
    constructor(private readonly platformSettingsRepository: IPlatformSettingsRepository) {}

    execute = async (): Promise<PlatformSettingsDto> => {
        const entity = await this.platformSettingsRepository.getPlatformSettings();
        return PlatformSettingsMapper.toPlatformSettingsDto(entity);
    };
}
