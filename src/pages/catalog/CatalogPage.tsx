import { useGetProductsQuery } from "../../entities/product/api/productApi";
import { ProductList } from "../../features/product/ui/ProductList";

export function CatalogPage(){
    const{data: products = [], isLoading, isError} = useGetProductsQuery()
    return(
        <main>
            <h1>Каталог товарів</h1>
            {isLoading && <p>Завантаження товарів...</p>} 
            {isError && <p>Не вдалося завантажити товари</p>}
            {!isLoading && !isError && (products.length > 0
                                        ?<ProductList products={products}/>
                                        :<p>Товарів не знайденно</p>)}
        </main>
    )
}