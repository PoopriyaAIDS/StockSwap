import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();
    const data = location.state;
    function handleLogout() {
        alert("Logged out successfully");
        navigate("/login");
    }
    

    return( 
       <div>
          <h1>Business Dashboard</h1>
            <p>Welcome</p>
            <p>Email: {data?.email}</p>
            <button onClick={handleLogout}>Logout</button>
            <button onClick={() => navigate("/marketplace")}>Market place</button>
       </div>
     ) ;
}
export default Dashboard;