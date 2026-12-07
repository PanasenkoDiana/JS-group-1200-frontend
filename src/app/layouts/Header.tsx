import { Link } from "react-router";
import { useAuth } from "../../entities/user/model/useAuth";
import { LogoutButton } from "../../features/auth/ui/LogoutButton";
export function Header() {
    const { user, isLoading } = useAuth();
    return (
        <header className="site-header">
        <div className="header">
        </div>
            <nav className="navigation" aria-label="Основна навігація">
                <Link to="/catalog">Каталог</Link>
                {isLoading ? null : user ? (
                    <>
                    <Link to="/profile">Профіль</Link>
                    <span className="navigation-user">{user.email}</span>
                    <LogoutButton />
                    </>
                ) : (
                <>
                    <Link to="/login">Вхід</Link>
                    <Link to="/register">Реєстрація</Link>
                    </>
                )}
            </nav>
        </header>
    )
}