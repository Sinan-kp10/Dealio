import { redis } from "../../../../infrastructure/database/redis/redis-client";
import { MaintenanceStatusDto } from "../../application/dto/platform-settings.dto";
import { IMaintenanceCacheService } from "../../application/interfaces/maintenance-cache.interface";

export class RedisMaintenanceCacheService implements IMaintenanceCacheService {
    private readonly CACHE_KEY = "platform:maintenance";

    get = async (): Promise<MaintenanceStatusDto | null> => {
        const cached = await redis.get(this.CACHE_KEY);
        if (!cached) {
            return null;
        }
        return JSON.parse(cached) as MaintenanceStatusDto;
    };

    set = async (status: MaintenanceStatusDto): Promise<void> => {
        await redis.set(this.CACHE_KEY, JSON.stringify(status));
    };
}
