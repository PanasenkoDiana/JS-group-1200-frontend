import { Route, Routes } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { CatalogPage } from "../../pages/catalog/CatalogPage";
import { LoginPage } from "../../pages/login/LoginPage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { HomeLayout } from "../layouts/HomeLayout";
import { HomePage } from "../../pages/home/HomePage";

export function AppRouter(){
    return(
        <Routes>
            <Route path= "/" element= {<HomeLayout/>}>
                <Route index element= {<HomePage/>}/>
            </Route>
            <Route element= {<MainLayout/>}>
                <Route path= "/login" element= {<LoginPage/>}/>
                <Route path= "/register" element= {<RegisterPage/>}/>
                <Route path= "/catalog" element= {<CatalogPage/>}/>
                {/* <Route path= "*" element= {<NotFoundPage/>}/> */}
            </Route>
        </Routes>
    )
}