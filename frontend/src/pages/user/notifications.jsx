import { useNavigate } from "react-router-dom";
function Notifications() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Notifications</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <button onClick={() => navigate("/orders")}>My Orders</button>
            <button onClick={() => navigate("/requests")}>Purchase Requests</button>
            <button onClick={() => navigate("/marketplace")}>Marketplace</button>
        </div>
    );
}
export default Notifications;