import { useState } from "react";
import { useNavigate } from "react-router-dom";
function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    function formsubmit(e) {
        e.preventDefault();
        console.log({ email, password });
        alert("Admin Login Successful");
        navigate("/admin/dashboard", {
            state: { email }
        });
    }
    return (
        <div>
            <form onSubmit={formsubmit}>
                <input type="email" placeholder="Admin Email" required value={email}  onChange={(e) => setEmail(e.target.value)} />
                <br/><br/>
                <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                <br/><br/>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default AdminLogin;