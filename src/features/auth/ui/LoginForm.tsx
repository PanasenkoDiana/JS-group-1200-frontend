import { useForm } from 'react-hook-form';

import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { useLoginMutation } from '../api/authApi';

type LoginFormType = {
    email: string,
    password: string
}
export function LoginForm(){
    const {register, handleSubmit, setError,
        // formState - зберігає інформацію про стан форм
        // isValid - показує чи прошли всі поля перевірку
        // isDirty - показую чи було поле якось змінено
        formState:{errors, isValid, isDirty}
    // () всередині вказуємо обь'ект з налаштуваннями форм
    } = useForm<LoginFormType>({
        // mode - це параметр який відповідає в який момент будуть перевірятися введені данні
        mode: 'onChange',
        // defaultValues - задає стандартні значення для полей
        defaultValues: {
            email: "",
            password: ""
        }  
    })

    
    const [loginUser, {isLoading}] = useLoginMutation() 
    
    async function onSubmit(data: LoginFormType){
        try{
            // unwrap -- це метод з RTK-query, який дозволяє зручно обробляти результат запиту до серверу.
            await loginUser(data).unwrap()
        
        }
        catch(error){
            const apiError = error as FetchBaseQueryError
            var message = "Не вдалося увійти"
            if (apiError.status === 401){
                message = "Неправильний імейл, або пароль"
            } 
            else if (apiError.status === "FETCH_ERROR" || apiError.status === "TIMEOUT_ERROR"){
                message = "Не вдалося з'єднатися із сервером"
            
            }
            else if (typeof apiError.status === "number" && apiError.status >= 500){
                message = "Помилка серверу"
            }
            // setError -- метод, який встановлює помилку. Приймає першим параметром тип помилки і об'єкт
            setError("root", {message})
        }

        
    }

    return (
        // noValidate - атрибут форми який вимикає звичайну перевірку браузера
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <h2>Login</h2>
            <input type= "email" placeholder= "email" {...register("email", {
                required:"vayidite email",
                maxLength: {
                    value: 254,
                    message: "slishkom mnogo"
                },
                pattern: {
                    //регулярний вираз якому повивен відповідати введений імейл
                    value: /^\S+@\S+\.\S+$/,
                    message: "email govno"
                }
            })}/>
            {errors.email&&(
                <h5>{errors.email.message}</h5>
            )}
            <input type= "password" placeholder= "password" {...register("password",{
                required: "password choto"
            })}/>
            {errors.password&&(
                <h4>{errors.password.message}</h4>
            )}
            {!isDirty?"zapolnit formu": isValid?"vse good": "vse ploho"}
            {errors.root && (
                <p>{errors.root.message}</p>
            )}
            <button type= "submit" disabled = {isLoading}>
                {isLoading?"Виконується вхід":"Увійти"}
            </button>
        </form>

    )
}