import { Route, Routes } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { CatalogPage } from "../../pages/catalog/CatalogPage";
import { LoginPage } from "../../pages/login/LoginPage";
import { RegisterPage } from "../../pages/register/RegisterPage";

export function AppRouter(){
    return(
        <Routes>
            <Route path= "/" element= {<MainLayout/>}>
                <Route index element= {<CatalogPage/>}/>
                <Route path= "/login" element= {<LoginPage/>}/>
                <Route path= "/register" element= {<RegisterPage/>}/>
                <Route path= "/catalog" element= {<CatalogPage/>}/>
                {/* <Route path= "*" element= {<NotFoundPage/>}/> */}
            </Route>
        </Routes>
    )
}