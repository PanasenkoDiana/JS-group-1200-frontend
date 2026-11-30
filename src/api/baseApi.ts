import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../types/product";
type RegisterRequest = {
    email: string;
    password: string;
}
type RegisterResponse = {
    id: number;
    email: string;
}
type LoginRequest = {
    email: string;
    password: string;
}  

type UserResponse = {
    id: number;
    email: string;
}

// створюємо обєкт Api 
export const baseApi = createApi({
//унікальне імя зрізу для redux store
    reducerPath: "api",
//налаштовуємо базовий http запит
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:8000",
//Налаштування, яке дозволяє передавати додаткові данні авторизації 
        credentials: "include"
    }),
    tagTypes: ["Me"],
//описуємо усі запити до бєкенду
    endpoints: (builder)=>({
        getProducts: builder.query<Product[], void>({
            query: () => "/products"
        }),
        register: builder.mutation<RegisterResponse, RegisterRequest>({
            query: (data) => ({
                url: "auth/register",
                method: "POST",
                body: data
            })
        }),
        login: builder.mutation<void, LoginRequest>({
            query: (data) => ({
                url: "auth/login",
                method: "POST",
                body: data
            }),
// Говорить, що данні , які помічені цим тегом потрібно оновити(отримати)
            invalidatesTags: ["Me"],
        }),
        getMe: builder.query<UserResponse, void>({
            query: () => "auth/me",
//Помічає отрмианні данні з серверу 
            providesTags: ["Me"],
        })
    })
})
//експортуємо апі під назвою хука useGetProductsQuery
export const {useGetProductsQuery, useRegisterMutation, useLoginMutation, useGetMeQuery} = baseApi




