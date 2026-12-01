import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../App.css";
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const location = useLocation()
    const formsubmit = (e) => {
        e.preventDefault();
        const registerdata = location.state;
        console.log("Login Data:", {email, password});
        console.log("register data:", registerdata);
        if(registerdata && email === registerdata.email && password === registerdata.password){
            console.log("Login Successful");
            navigate("/dashboard", {
                state: { email }
        });
    } else {
        console.log("Invalid details");
        alert("Invalid Email or Password");
    }
};
        
    return (
        <div className="auth-page">
            <form className="auth-form login-form" onSubmit={formsubmit}>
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