import { useGetMeQuery } from "../api/userApi";

export function useAuth(){
    const{
        data,
        isLoading,
        isError
    }= useGetMeQuery()

    const user = !isError && data ? data : null 
    return {user, isLoading}
} 