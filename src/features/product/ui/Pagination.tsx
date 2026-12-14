type PaginationProps = {
    page: number;
    totalPages: number;
    disabled?: boolean;
    onPageChange: (page: number)=>void
}
export function Pagination({page, totalPages, disabled=false, onPageChange}:PaginationProps){
    if (totalPages <= 1)
        return null
    const start = Math.max(1, page - 2)
    const end = Math.min(totalPages, start + 4)
    const range = Math.max(1, end - 4)
    const pages = Array.from(
        {length: end - range + 1},
        // Нижнє підкреслення в аргументі функції вказує на те, 
        // що перший параметр не використовується
        // index - порядковий номер який використовується щоб 
        // сгенерувати масив з послідовних чисел
        (_, index) => range + index
    )
    return (
        <div> 
            <button 
                type="button" 
                disabled={disabled || page === 1} 
                onClick={()=>onPageChange(page - 1)}
            >
                back
            </button>
            {pages.map((number)=>(
                <button 
                    key={number} 
                    type="button" 
                    area-current={number === page ? "page" : undefined} 
                    disabled={disabled || number === page} 
                    onClick={()=>onPageChange(number)}
                >
                    {number}
                </button>
            ))}
            <button 
                type="button" 
                disabled={disabled || page >= totalPages} 
                onClick={()=>onPageChange(page + 1)}
            >
                next

            </button>
            <h1>Page {page} of {totalPages}</h1>
        </div>
    )
}