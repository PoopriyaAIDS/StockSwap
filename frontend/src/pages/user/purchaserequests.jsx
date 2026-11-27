import { useNavigate } from "react-router-dom";
function PurchaseRequests() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Purchase Requests</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <button onClick={() => navigate("/marketplace")}>Marketplace</button>
            <button onClick={() => navigate("/orders")}>My Orders </button>
        </div>
    );
}
export default PurchaseRequests;