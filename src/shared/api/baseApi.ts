// Импортируем тип BaseQueryFn.
// Он описывает, какой должна быть наша собственная функция baseQuery.
import type {
    BaseQueryFn,

    // Тип аргументов запроса: строка или объект с настройками запроса.
    FetchArgs,

    // Тип ошибки, которую может вернуть fetchBaseQuery.
    FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

// createApi — создаёт API для RTK Query.
// fetchBaseQuery — стандартная функция RTK Query для выполнения HTTP-запросов.
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Mutex — специальный механизм (замок), который позволяет выполнять
// определённый участок кода только одному запросу одновременно.
// npm install async-mutex
import { Mutex } from "async-mutex";


// Создаём объект Mutex.
// Он нужен, чтобы несколько запросов одновременно не пытались обновить токены.
// Например, если три запроса получили 401, только один из них будет выполнять refresh,
// а остальные подождут его завершения.
const mutex = new Mutex();


// Создаём стандартную функцию для выполнения HTTP-запросов.
// В дальнейшем будем использовать её для обычных запросов,
// обновления токенов и повторного выполнения запросов.
const baseQuery = fetchBaseQuery({
    // Адрес нашего backend-сервера.
    baseUrl: "http://localhost:3000",

    // Разрешаем браузеру отправлять cookies вместе с запросами
    // и принимать новые cookies от backend.
    // Это необходимо, поскольку Access Token и Refresh Token
    // хранятся в HttpOnly cookies.
    credentials: "include",
});


// Создаём собственную функцию-обёртку над baseQuery.
// Её задача — автоматически обновлять сессию,
// если сервер вернул ошибку 401 Unauthorized.
//
// BaseQueryFn — тип, который описывает нашу функцию.
//
// string | FetchArgs — какие аргументы принимает функция:
// строку или объект с настройками запроса.
//
// unknown — тип данных, которые может вернуть запрос.
//
// FetchBaseQueryError — тип ошибки, которую может вернуть запрос.
//
// async — функция асинхронная, потому что внутри мы ожидаем
// ответы от сервера с помощью await.
const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {

    // Проверяем, не выполняет ли другой запрос обновление токенов.
    // Если Mutex закрыт, ждём, пока другой запрос закончит refresh.
    // Благодаря этому мы не отправляем запросы со старыми cookies.
    await mutex.waitForUnlock();

    // Выполняем первоначальный запрос к backend.
    // args содержит адрес и настройки запроса.
    // api и extraOptions — дополнительные параметры RTK Query.
    //
    // await нужен, чтобы дождаться ответа сервера.
    // Результат сохраняем в переменную result.
    let result = await baseQuery(args, api, extraOptions);


    // Проверяем, вернул ли сервер ошибку 401 Unauthorized.
    //
    // 401 означает, что запрос не авторизован.
    // В нашем случае это может произойти, если Access Token истёк.
    //
    // Если ошибки нет или статус отличается от 401,
    // обновлять токены не нужно.
    if (result.error && result.error.status === 401) {

        // Проверяем, свободен ли Mutex.
        // Если он свободен, значит, ни один другой запрос
        // сейчас не занимается обновлением токенов.
        if (!mutex.isLocked()) {

            // Закрываем Mutex и получаем функцию release.
            //
            // Пока Mutex закрыт, другие запросы не смогут
            // начать собственное обновление токенов.
            //
            // release — функция, которая откроет Mutex.
            const release = await mutex.acquire();

            try {

                // Отправляем POST-запрос на backend,
                // чтобы обновить пару токенов.
                //
                // Backend проверяет Refresh Token и,
                // если он действителен, записывает новые токены
                // в HttpOnly cookies.
                //
                // Результат запроса сохраняем в refreshResult.
                const refreshResult = await baseQuery(
                    {
                        url: "/auth/refresh",
                        method: "POST",
                    },
                    api,
                    extraOptions,
                );

                // Проверяем, успешно ли backend выполнил обновление токенов.
                // Если refreshResult.data существует,
                // значит, запрос завершился успешно.
                if (refreshResult.data) {

                    // Повторяем первоначальный запрос.
                    // Теперь браузер отправит новые cookies,
                    // которые backend установил после refresh.
                    //
                    // Результат повторного запроса записываем в result.
                    result = await baseQuery(args, api, extraOptions);
                }

            } finally {

                // В любом случае открываем Mutex.
                //
                // finally выполняется независимо от того,
                // завершился запрос успешно или произошла ошибка.
                // Это важно, чтобы остальные запросы не остались ждать навсегда.
                release();
            }

        } else {

            // Если Mutex уже закрыт, значит, другой запрос
            // прямо сейчас обновляет токены.
            //
            // Не отправляем ещё один POST /auth/refresh,
            // а просто ждём завершения обновления.
            await mutex.waitForUnlock();

            // Когда Mutex откроется, повторяем первоначальный запрос.
            // К этому моменту другие запросы уже должны использовать новые cookies.
            result = await baseQuery(args, api, extraOptions);
        }
    }

    // Возвращаем результат запроса.
    //
    // Это может быть успешный ответ backend
    // или информация об ошибке, если запрос не удался.
    return result;
};


// Создаём API с помощью createApi.
export const baseApi = createApi({

    // Название reducer, под которым API будет храниться в Redux Store.
    // Redux Store — это центральное хранилище данных приложения, 
    // в котором хранится общее состояние (state), доступное разным компонентам.
    reducerPath: "api",

    // Вместо обычного fetchBaseQuery используем нашу функцию.
    // Теперь все запросы этого API автоматически обрабатывают ошибку 401
    // и при необходимости обновляют токены.
    baseQuery: baseQueryWithReauth,

    // Список тегов, которые используем для управления кешем RTK Query.
    tagTypes: ["Me"],

    // Здесь пока нет endpoints.
    // Они будут добавляться отдельно через injectEndpoints
    // в authApi, userApi, productApi и других файлах.
    endpoints: () => ({}),
});