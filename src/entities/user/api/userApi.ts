
import { baseApi } from "../../../shared/api/baseApi";
import type { User } from "../model/types";

//injectEndpoints - метод, який дозволяє додати новий запит в бейс апі
const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
       getMe: builder.query<User, void>({
            query: () => "auth/me",
            providesTags: ["Me"]
       })
    })
})

export const { useGetMeQuery } = userApi