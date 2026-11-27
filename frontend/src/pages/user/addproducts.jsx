import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
function AddProduct() {
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();
    function onSubmit(data) {
        console.log(data);
        alert("Product added successfully!");
    }
    return (
        <div>
            <h1>Add Surplus Product</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <br ></br>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" placeholder="Product Name" {...register("productName")}  />
                <br/><br/>
                <input  type="number" placeholder="Quantity" {...register("quantity")} />
                <br/><br/>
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