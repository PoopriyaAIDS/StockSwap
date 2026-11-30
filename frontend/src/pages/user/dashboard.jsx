import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../../components/FormSchema/api";
function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();
    const[userData, setUserdata] = useState("");
    const data = location.state;
    useEffect(() => {
      setUserdata(data);
      console.log(userData);
    },[])
    const checkendpoint = async () => {
      const response = await API.get("/api/get");
      console.log(response.data);
    }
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
            <button onClick={checkendpoint}>Check</button>
            <button onClick={handleLogout}>Logout</button>
            
       </div>
     ) ;
}
export default Dashboard;