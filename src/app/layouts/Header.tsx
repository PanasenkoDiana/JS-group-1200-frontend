import { Link } from "react-router"
import { useAuth } from "../../entities/user/model/useAuth"
import { LogoutButton } from "../../features/auth/ui/LogoutButton"

export function Header(){
    const{
        user,
        isLoading
    }= useAuth()

    return(
        <header className="header">
            {isLoading ? null : user ? (
                <>
                    <Link to="/profile">Profile</Link>
                    
                    <LogoutButton/>
                </>
            ):(
                <>                
                    <Link to="/login">Login</Link>

                    <Link to="/register">Register</Link>
                </>
            )
        }
        </header>
    )
}