import { useGetMeQuery } from "../api/userApi";
export function useAuth() {
    const { data, isLoading, isError } = useGetMeQuery();
    // Після помилки RTK Query залишає в data попередню відповідь, тому перевіряємо isError.
    const user = !isError && data ? data : null;
    return { user, isLoading };
}
