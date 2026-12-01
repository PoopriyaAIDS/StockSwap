import { useLocation, useNavigate } from "react-router-dom";
import API from "../../components/FormSchema/api";
function PurchaseRequests() {
    const navigate = useNavigate();
    const location = useLocation();
    const product = location.state;
    const addRequest = async() => {
        try{
            const response = await API.post("/api/purchase-requests/add", product);
            console.log(response.data);
            alert("Request Submitted");
        }catch(error){
            console.log(error);
            alert("Purchase request failed");
        }
    }
    return (
        <div>
            <h1>Purchase Requests</h1>
            <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
            <button onClick={() => navigate("/marketplace")}>Marketplace</button>
            <button onClick={() => navigate("/orders")}>My Orders </button>
            <br></br>
            <button onClick={addRequest}>Submit Purchase Request</button>
        </div>
    );
}
export default PurchaseRequests;