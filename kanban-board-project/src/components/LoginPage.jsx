import { useContext } from "react";
import { AppContext } from "../App";

export default function LoginPage() {
    const { handleLogin } = useContext(AppContext)

    return (
        <>
            <div className="login-container">
                <h1>Kanban Board</h1>
                <p>Login do set up your personal tasks.</p>
                <button className="login-btn" onClick={handleLogin}>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                    Log in with Google
                </button>
            </div>
        </>
    )
}