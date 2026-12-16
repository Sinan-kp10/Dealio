import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {
  EnterpriseProfileEntity,
  UpdatedEnterpriseDetailsData,
} from "../entities/enterprise-profile.entity";

export interface IEnterpriseProfileRepository extends IBaseRepository<EnterpriseProfileEntity> {
  findEnterpriseProfile(id: string): Promise<EnterpriseProfileEntity | null>;
  updateEnterpriseDetails(userId: string,enterpriseId: string,data: UpdatedEnterpriseDetailsData): Promise<EnterpriseProfileEntity>;
}
