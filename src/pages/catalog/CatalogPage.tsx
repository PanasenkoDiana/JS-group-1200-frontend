import { useSearchParams } from "react-router";
import { useGetProductsQuery } from "../../entities/product/api/productApi";
import { ProductList } from "../../features/product/ui/ProductList";

const take = 2
export function CatalogPage(){
    const [searchParams, setSearchParams]= useSearchParams()
    const paramsPage = searchParams.get('page')
    const page = Number(paramsPage)
    const finalPage = 
        paramsPage !== null &&
        Number.isInteger(page) &&
        page>=1 &&
        page<=10000
            ? page
            : 1
    const paramsCategory = searchParams.get('categoryId')
    const category = Number(paramsCategory)
    const finalCategory = 
        paramsCategory !== null &&
        Number.isInteger(category) &&
        category>=0
            ? category
            : undefined
    const {currentData, isFetching, isError, refetch} = useGetProductsQuery({
        page: finalPage,
        take,
        categoryId:finalCategory
    })
    function changePage(nextPage: number){
        const nextParams = new URLSearchParams(searchParams)
        if (nextPage === 1){
            nextParams.delete('page')
        }
        else{
            nextParams.set('page', String(nextPage))
        }
        setSearchParams(nextParams)
    }
}
