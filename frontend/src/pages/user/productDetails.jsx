import { useNavigate } from "react-router-dom";

function ProductDetails() {
    const navigate = useNavigate;
    return(
        <>
         <div>Product Details</div>
         <button onClick={() => navigate("/marketplace")}>Back to Marketplace</button>
         <br ></br>
         <button onClick={() => navigate("/requests")}>Purchase Request</button>

         </>
    );
        }
export default ProductDetails;