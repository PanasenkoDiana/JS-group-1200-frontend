import type { User } from "../../../entities/user/model/types";
import { baseApi } from "../../../shared/api/baseApi";

type AuthRequest = {
    email: string;
    password: string;
}

const authApi = baseApi.injectEndpoints({
    endpoints: (builder)=>({
        register: builder.mutation<User, AuthRequest>({
            query: (data) => ({
                url: "auth/register",
                method: "POST",
                body: data
            })
        }),
        login: builder.mutation<void, AuthRequest>({
            query: (data) => ({
                url: "auth/login",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["Me"],
        }),
        logout: builder.mutation<void, void>({
            query: () => ({
                url: "auth/logout",
                method: "POST"
            }),
            invalidatesTags: ["Me"]
        })
    })
})
export const { useRegisterMutation, useLoginMutation, useLogoutMutation } = authApi