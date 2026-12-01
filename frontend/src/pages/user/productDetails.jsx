import { useLocation, useNavigate } from "react-router-dom";
function ProductDetails() {
    const navigate = useNavigate();
    const location = useLocation();
    const product = location.state;
    return(
        <>
         <div>Product Details</div>
         <button onClick={() => navigate("/marketplace")}>Back to Marketplace</button>
         <br ></br>
         <button onClick={() => navigate("/requests", {state: product})}>Purchase Request</button>

         </>
    );
        }
export default ProductDetails;