

// Outlet - місце в середині спільного лейаут, куди роутер вставляє потрібну дочірню сторінку
import { Outlet } from "react-router";
import { Header } from "./header/Header";

export function MainLayout(){
    return(
        <>
            <Header/>
            <main>
                <Outlet/>
            </main>
        </>
    )
}