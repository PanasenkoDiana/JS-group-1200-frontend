
import { baseApi } from "../../../shared/api/baseApi";
import type { GetProductParams, ProductsPageResponse } from "../model/types";

const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query<ProductsPageResponse, GetProductParams>({
            query: ({page, take, categoryId}) => ({
                url: "/products",
                params: {
                    page, take, ...(categoryId !== undefined ? {categoryId} : {})
                }
            })
        }),
    })
})

export const {useGetProductsQuery} = productApi