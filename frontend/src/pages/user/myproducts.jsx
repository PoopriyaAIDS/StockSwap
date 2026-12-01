import { useNavigate } from "react-router-dom";
import API from "../../components/FormSchema/api";
import { useState, useEffect } from "react";
function MyProducts() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const getProducts = async() => {
            try{
                const response = await API.get("/api/products/get");
                setProducts(response.data.data);
            }catch(error){
                console.log(error);
            }
        }
        getProducts();
    }, []);
    return( 
        <>
    <div>My Products</div>
    <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    <button onClick={() => navigate("/add-product")}>Add Product</button>
    <button onClick={() => navigate("/marketplace")}>Marketplace</button>
    <h2>Product List</h2>
    {products.map((product) => (
        <div key={product._id}>
            <p>Product Name: {product.productName}</p>
            <p>Quantity: {product.quantity}</p>
            <p>Price: {product.price}</p>

        </div>
    ))}
    </>
    );
}
export default MyProducts;