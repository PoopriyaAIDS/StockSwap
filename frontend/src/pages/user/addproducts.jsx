import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../../components/FormSchema/api";
function AddProduct() {
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();
    
    const onSubmit = async(data) => {
        try {
            const response = await API.post("/api/products/add", data);
            console.log(response.data);
            alert("Product added successfully");
        
    } catch(error){
        console.log(error);
        alert("Product addition failed");
    }
}
    return (
        <div>
            <h1>Add Surplus Product</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <br ></br>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>Enter the name of the product:</label>
                <input type="text" placeholder="Product Name" {...register("productName")}  />
                <br/><br/>
                <label>Enter the quantity:</label>
                <input  type="number" placeholder="Quantity" {...register("quantity")} />
                <br/><br/>
                <label>Enter the price:</label>
                <input type="number" placeholder="Price" {...register("price")} />
                <br/><br/>
                <button type="submit">Add Product</button>
            </form>
            <br />
            <button onClick={() => navigate("/my-products")}>View Products</button>            
        </div>
    );
}
export default AddProduct;