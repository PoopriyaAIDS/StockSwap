import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../components/FormSchema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/FormSchema/api";
import "../App.css";
function Register() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit = async (data) => {
        console.log(data);
        try {
            const response = await API.post("/api/users/register", data)
            if(response.data.success === true){
            alert("Registration Successful!");
            navigate("/login", {
                state: data
            })
        }else{
            console.log(data)
        }
    } catch (error) {
            console.log(error.response.data);
           
        }
        }
    
    return (
        <div className="auth-page">
            <h1>StockSwap Registration</h1>
            <form className="auth-form register-form" onSubmit={handleSubmit(onSubmit)}>
                <input type="text" placeholder="Business Name" {...register("businessName")} />
                <p>{errors.businessName?.message}</p>
                <input type="text" placeholder="Owner Name" {...register("ownerName")}/>
                <p>{errors.ownerName?.message}</p>
                <input type="email" placeholder="Email" {...register("email")} />
                <p>{errors.email?.message}</p>
                <input type="tel" placeholder="Phone Number" {...register("phone")} />
                <p>{errors.phone?.message}</p>
                <input type="password" placeholder="Password" {...register("password")} />
                <p>{errors.password?.message}</p>
                <input type="password" placeholder="Confirm Password" {...register("confirmPassword")} />
                <p>{errors.confirmPassword?.message}</p>
                <textarea placeholder="Business Address" {...register("address")} />
                <p>{errors.address?.message}</p>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;
