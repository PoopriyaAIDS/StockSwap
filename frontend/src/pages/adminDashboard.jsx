import { useLocation, useNavigate } from "react-router-dom";
function AdminDashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const data = location.state;

    function handleLogout() {
        alert("Admin logged out successfully");
        navigate("/admin/login");
    }
    return(
   <>
     <div>Admin Dashboard</div>
     <p>Welcome</p>
     <p>Email: {data?.email}</p>
     <button onClick={handleLogout}>Logout</button>
   </>
 );
}
export default AdminDashboard;