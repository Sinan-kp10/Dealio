export interface IBaseRepository<T, CreateInput = Partial<T>, UpdateInput = Partial<T>> {
  
  findById(id: string): Promise<T | null>;

  create?(data: CreateInput): Promise<T>;

  update?(id: string, data: UpdateInput): Promise<T>;

  delete?(id: string): Promise<void>;
}
