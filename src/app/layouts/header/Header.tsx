import { type ReactNode } from "react"
import { useAuth } from "../../../entities/user/model/useAuth"
import { Link } from "react-router"
import { CartIcon } from "../../../shared/ui/icons/CartIcon"
import { UserIcon } from "../../../shared/ui/icons/UserIcon"
import styles from "./Header.module.css"

interface HeaderProps{
    variant?: "default" |  "hero"
    children?: ReactNode

}
export function Header({variant= "default", children}:HeaderProps){
    const{user} = useAuth()
    return(
        <header className={styles.header} data-variant={variant}>

            <div className={styles.bar}>
                <nav className={styles.nav}>
                    <Link to="/catalog" className={styles.link}> Каталог </Link>
                    <Link to="/about" className={styles.link}> Про нас </Link>
                    <Link to="/contacts" className={styles.link}> Контакти </Link>
                </nav>

                <Link to="/" className={styles.logo}> Головна </Link>

                <div className={styles.actions}>
                    <button type="button" className={styles.icons} aria-label="Кошик"> <CartIcon/> </button>
                    <Link to="/profile" className={styles.icons} aria-label="Профіль"> <UserIcon/> </Link>
                </div>

            </div>

            {children}
        </header>
    )
}