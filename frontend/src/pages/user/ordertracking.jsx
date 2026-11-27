import { useNavigate } from "react-router-dom";
function OrderTracking() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Order Tracking</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <button onClick={() => navigate("/orders")}>My Orders</button>
            <button onClick={() => navigate("/notifications")}>Notifications</button>
        </div>
    );
}
export default OrderTracking;