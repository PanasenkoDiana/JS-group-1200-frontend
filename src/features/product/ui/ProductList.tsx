import type { Product } from "../../../entities/product/model/types"
import { ProductCard } from "../../../entities/product/ui/ProductCard"

type ProductListProps = {
    products: Product[] 
}
export function ProductList({products}:ProductListProps){
    return(
        <div className="products">
            {products.map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
    )
}