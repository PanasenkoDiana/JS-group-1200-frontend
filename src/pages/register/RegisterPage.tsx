import { Link } from "react-router";
import { RegisterForm } from "../../features/auth/ui/RegisterForm";

export function RegisterPage(){
    return(
        <section>
            <RegisterForm/>
            <p>
                <Link to= '/login'> Якщо э аккаунт увійти </Link>
            </p>
        </section>
    )
}