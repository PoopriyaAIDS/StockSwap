import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const formsubmit = (e) => {
        e.preventDefault();
        console.log({email,password});
        alert("Login Successful");
        navigate("/dashboard", {
            state: { email }
        });
    };
    return (
        <div>
            <form onSubmit={formsubmit}>
                <input type="email" placeholder="Enter Business Email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
                <br/><br/>
                <input type="password" placeholder="Enter Password" required value={password} onChange={(e) => setPassword(e.target.value)}/>
                <br/><br/>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;