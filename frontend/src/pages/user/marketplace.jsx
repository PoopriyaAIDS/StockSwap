import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/FormSchema/api";

function Marketplace() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const getProducts = async() => {
            try {
                const response = await API.get("/api/products/get");
                setProducts(response.data.data);
            } catch(error){
                console.log(error);
            }
        }
        getProducts();
    }, []);
    return( 
        <>
    <div>Product Marketplace</div>
    <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    <h2>Available Products</h2>
            {products.map((product) => (
                <div key={product._id}>
                    <p>Product Name: {product.productName}</p>
                    <p>Quantity: {product.quantity}</p>
                    <p>Price: {product.price}</p>
                    <button onClick={() => navigate("/product", {state: product})}>View Details</button>
                    </div>
    
            ))}
            </>
    );
}
export default Marketplace;