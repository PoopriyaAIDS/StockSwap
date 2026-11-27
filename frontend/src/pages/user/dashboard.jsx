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
            <button onClick={() => navigate("/profile")}> Profile </button>
            <br ></br>
            <button onClick={() => navigate("/marketplace")}> Marketplace </button>
            <br ></br>
            <button onClick={() => navigate("/add-product")}> AddProduct </button>
            <br ></br>
            <button onClick={() => navigate("/my-products")}> MyProducts </button>
            <br ></br>
            <button onClick={() => navigate("/requests")}> PurchaseRequests </button>
            <br ></br>
            <button onClick={() => navigate("/orders")}> MyOrders </button>
            <br ></br>
            <button onClick={() => navigate("/order-tracking")}> OrderTracking </button>
            <br ></br>
            <button onClick={() => navigate("/notifications")}> Notifications </button>
            <br ></br>
            <button onClick={handleLogout}>Logout</button>
            
       </div>
     ) ;
}
export default Dashboard;