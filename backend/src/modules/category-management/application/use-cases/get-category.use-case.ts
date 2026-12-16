import { IUseCase } from "../../../../shared/application/base.usecase";
import { ICategoryRepository } from "../../domain/repositories/category.repository";
import { CategoryListFiltersDto, PaginatedCategoryDto } from "../dto/category-list.dto";
import { CategoryDtoMapper } from "../mappers/category-dto.mapper";

export class GetCategoryUseCase implements IUseCase<CategoryListFiltersDto, PaginatedCategoryDto> {
    constructor(private readonly categoryRepository : ICategoryRepository){}

    execute = async(input : CategoryListFiltersDto): Promise<PaginatedCategoryDto> => {
        
        const result = await this.categoryRepository.findCategories(input);
        return CategoryDtoMapper.toPaginatedCategoryDto(result);
    }
}