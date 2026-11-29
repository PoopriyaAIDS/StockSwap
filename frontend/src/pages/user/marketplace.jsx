import { useNavigate } from "react-router-dom";

function Marketplace() {
    const navigate = useNavigate
    return( 
        <>
    <div>Product Marketplace</div>
    <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </>
    );
}
export default Marketplace;