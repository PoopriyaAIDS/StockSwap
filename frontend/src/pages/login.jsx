import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../App.css";
import API from "../components/FormSchema/api";
import { jwtDecode } from "jwt-decode";
function Login() {
    //const [email, setEmail] = useState("");
    //const [password, setPassword] = useState("");
    const [logindata, setLogindata] = useState({
        email:"",
        password:""
    });
    const navigate = useNavigate();
    const location = useLocation()
    function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
  })
  }
    const formsubmit = async(e) => {
        e.preventDefault();
        try{
            const response = await API.post("api/auth/login", logindata)
            if(response.data.success === true){
                localStorage.setItem("token", response.data.token);
                const decode = jwtDecode(response.data.token);
                console.log(decode);
                if(decode.role === "admin"){
                alert("login successfull");
                navigate("/admin/dashboard", {state: response.data.user});
            }else{
                alert("Login successful");
                navigate("/dashboard", {
                    state: response.data.user
                });
            }

            }
         } catch(error){
                console.log(error.response.data);
        }
    };

        
    return (
        <div className="auth-page">
            <form className="auth-form login-form" onSubmit={formsubmit}>
                <input type="email" placeholder="Enter Business Email" required name ="email" onChange={handlechange}/>
                <br/><br/>
                <input type="password" placeholder="Enter Password" required name ="password" onChange={handlechange}/>
                <br/><br/>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;