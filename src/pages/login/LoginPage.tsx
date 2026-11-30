import { LoginForm } from "../../features/auth/ui/LoginForm";
import { Link } from "react-router"

export function LoginPage(){
    return(
        <section>
            <LoginForm/>
            <p>
                <Link to= '/register'> Створити акаунт </Link>
            </p>

            <p>
                <Link to= '/profile'> Перейти у профіль </Link>
            </p>
        </section>
    )
}