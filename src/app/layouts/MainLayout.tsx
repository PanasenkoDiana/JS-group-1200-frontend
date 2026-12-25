import { Outlet } from "react-router";
import { Header } from "./header/Header";
import styles from "./Layout.module.css";

export function MainLayout() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <Outlet />
            </main>
        </>
    );
}