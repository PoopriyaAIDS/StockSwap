import { useNavigate } from "react-router-dom";
function MyOrders() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>My Orders</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <button onClick={() => navigate("/requests")}>Purchase Requests</button>
            <button onClick={() => navigate("/order-tracking")}>Order Tracking</button>
            <button onClick={() => navigate("/notifications")}>Notifications</button>
        </div>
    );
}
export default MyOrders;