import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Mutex } from "async-mutex";


const mutex = new Mutex()

const baseQuery = fetchBaseQuery({
        baseUrl: "http://localhost:8000",
        credentials: "include"
    })
    const baseQueryWithReauth: BaseQueryFn <
        string|FetchArgs,
        unknown,
        FetchBaseQueryError
    >  = async (args, api, extraOptions) => {
        // перевіряємо чи не виконується інший запит на оновлення токенів
        await mutex.waitForUnlock()
        let result = await baseQuery(args, api, extraOptions)
        if( result.error && result.error.status === 401){
            if (!mutex.isLocked()){
                // mutex.acquire() - отримується ф-ція для відкриття замка
                const release = await mutex.acquire()
                try {
                    const resultRefresh = await baseQuery(
                        {url: "/auth/refresh", method: "POST" },
                        api,extraOptions)
                    if (resultRefresh.data){
                        result = await baseQuery(args, api, extraOptions) 
                    }
                //finally виконує роботу незалежно від роботи try... catch...
                }finally{release()}
            } 

        } else {
            await mutex.waitForUnlock()
            result = await baseQuery(args, api, extraOptions) 
        } 
        return result
    }
     
export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["Me"],
    endpoints: () => ({})
})