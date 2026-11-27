import { useLocation, useNavigate } from "react-router-dom";
function AdminDashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    const data = location.state;
    function handleLogout() {
        alert("Admin logged out successfully");
        navigate("/admin/login");
    }
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome</p>
            <p>Email: {data?.email}</p>
            <h2>Admin Modules</h2>
            <button onClick={() => navigate("/admin/businesses")}>Manage Businesses</button>
            <button onClick={() => navigate("/admin/verification")}>Business Verification</button>
            <button onClick={() => navigate("/admin/products")}>Manage Products</button>
            <button onClick={() => navigate("/admin/orders")}>Manage Orders</button>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
export default AdminDashboard;