import { Link } from "react-router"

export function Header(){
    return(
        <header className="header">
            <Link to = "/catalog">Catalog</Link>
            <Link to = "/login">Login</Link>
            <Link to = "/register">Register</Link>
        </header>
    )
}