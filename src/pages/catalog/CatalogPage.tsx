import { useSearchParams } from "react-router";
import { useGetProductsQuery } from "../../entities/product/api/productApi";
import { ProductList } from "../../features/product/ui/ProductList";
import { Pagination } from "../../features/product/ui/Pagination";

const take = 2;

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramsPage = searchParams.get("page");
  const page = Number(paramsPage);
  const finalPage =
    paramsPage !== null &&
    Number.isInteger(page) &&
    page >= 1 &&
    page <= 10000
      ? page
      : 1;

  const paramsCategory = searchParams.get("categoryId");
  const category = Number(paramsCategory);
  const finalCategory =
    paramsCategory !== null && Number.isInteger(category) && category >= 0
      ? category
      : undefined;

  const { currentData, isFetching, isError, refetch } = useGetProductsQuery({
    page: finalPage,
    take,
    categoryId: finalCategory,
  });

  function changePage(nextPage: number) {
    const nextParams = new URLSearchParams(searchParams);
    if (nextPage === 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", String(nextPage));
    }
    setSearchParams(nextParams);
  }

  if (isError) {
    return (
      <main>
        <h1>Каталог товарів</h1>
        <p role="alert">Не вдалося завантажити товари.</p>
        <button type="button" onClick={() => refetch()}>
          Повторити запит
        </button>
      </main>
    );
  }

  if (!currentData) {
    return <p role="status">Завантаження товарів...</p>;
  }

  const { data: products, pagination } = currentData;

  return (
    <main aria-busy={isFetching}>
      <h1>Каталог товарів</h1>
      <p>Знайдено товарів: {pagination.total}</p>

      {products.length > 0 ? (
        <ProductList products={products} />
      ) : pagination.total === 0 ? (
        <p>У каталозі немає товарів.</p>
      ) : (
        <div>
          <p>На цій сторінці товарів немає.</p>
          <button type="button" onClick={() => changePage(1)}>
            Перейти до першої сторінки
          </button>
        </div>
      )}

      {products.length > 0 && (
        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          disabled={isFetching}
          onPageChange={changePage}
        />
      )}

      {isFetching && <p role="status">Оновлюємо список...</p>}
    </main>
  );
}