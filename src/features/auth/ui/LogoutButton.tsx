import { useLogoutMutation } from "../api/authApi";
//хук який автоматично перекидує на вказану адресу
import { useNavigate } from "react-router";

export function LogoutButton() {
    const [logout, {isError, isLoading}] = useLogoutMutation()
    const navigate = useNavigate()
    
    async function handleLogout() {
        try {
            await logout().unwrap()
            navigate("/login")
        }
        catch {}
    }
    
    return (
        <>
        <button type = "button" disabled = {isLoading} onClick={handleLogout}>{isLoading?"Вихід...":"Вийти"}</button>
        {isError && (<p>Не вдалося</p>)}
        </>
    )
}
