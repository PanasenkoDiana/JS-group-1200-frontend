import { Outlet } from "react-router";
import { Header } from "./header/Header";
import { HomeHero } from "./header/HomeHero";
import styles from "./Layout.module.css";

export function HomeLayout() {
    return (
        <>
            <Header variant="hero">
                <HomeHero />
            </Header>

            <main className={styles.main}>
                <Outlet />
            </main>
        </>
    );
}