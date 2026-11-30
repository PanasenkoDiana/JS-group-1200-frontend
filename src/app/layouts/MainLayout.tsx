import { Header } from "./Header";

// Outlet - місце в середині спільного лейаут, куди роутер вставляє потрібну дочірню сторінку
import { Outlet } from "react-router";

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