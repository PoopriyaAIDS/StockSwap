import { useForm } from "react-hook-form";

function AddProduct() {
    const { register, handleSubmit } = useForm();
    function onSubmit(data) {
        console.log(data);
        alert("Product added successfully!");
    }
    return (
        <div>
            <h1>Add Surplus Product</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" placeholder="Product Name" {...register("productName")}  />
                <br/><br/>
                <input  type="number" placeholder="Quantity" {...register("quantity")} />
                <br/><br/>
                <input type="number" placeholder="Price" {...register("price")} />
                <br/><br/>
                <button type="submit">Add Product</button>
            </form>
        </div>
    );
}
export default AddProduct;