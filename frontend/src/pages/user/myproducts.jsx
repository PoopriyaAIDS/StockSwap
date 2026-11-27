import { useNavigate } from "react-router-dom";
function MyProducts() {
    const navigate = useNavigate();
    return( 
        <>
    <div>My Products</div>
    <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    <button onClick={() => navigate("/add-product")}>Add Product</button>
    <button onClick={() => navigate("/marketplace")}>Marketplace</button>
    </>
    );
}
export default MyProducts;