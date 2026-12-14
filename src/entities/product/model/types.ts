export interface Category{
    id: number,
    name:string
}
export type Product = {
    id: number,
    name: string,
    price: number,
    image: string,
    category: Category
}
export type PaginationMeta = {
    page: number,
    take: number,
    total: number,
    totalPages: number
}
export type ProductsPageResponse = {
    data: Product[],
    pagination: PaginationMeta
}
export type GetProductParams = {
    page: number,
    take: number,
    categoryId?: number
}