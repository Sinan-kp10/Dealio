import { IUseCase } from "../../../../shared/application/base.usecase";
import { ISubCategoryRepository } from "../../domain/repositories/sub-category.repository";
import { PaginatedSubCategoryDto, SubCategoryListFiltersDto } from "../dto/sub-category.dto";
import { CategoryDtoMapper } from "../mappers/category-dto.mapper";

export class GetSubCategoryUseCase implements IUseCase<SubCategoryListFiltersDto, PaginatedSubCategoryDto> {
    constructor(private readonly subCategoryRepository: ISubCategoryRepository) {}

    execute = async (input: SubCategoryListFiltersDto): Promise<PaginatedSubCategoryDto> => {
        const result = await this.subCategoryRepository.findSubCategories(input);
        return CategoryDtoMapper.toPaginatedSubCategoryDto(result);
    };
}

