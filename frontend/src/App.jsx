import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/user/dashboard";
import AdminLogin from "./pages/admin/adminLogin";
import AdminDashboard from "./pages/admin/adminDashboard";
import Profile from "./pages/user/profile";
import Marketplace from "./pages/user/marketplace";
import ProductDetails from "./pages/user/productDetails";
import AddProduct from "./pages/user/addproducts";
import MyProducts from "./pages/user/myproducts";
import PurchaseRequests from "./pages/user/purchaserequests";
import MyOrders from "./pages/user/myorder";
import OrderTracking from "./pages/user/ordertracking";
import Notifications from "./pages/user/notifications";
import Home from "./pages/Home";
import Details from "./pages/admin/userDetails";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/product" element={<ProductDetails />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/my-products" element={<MyProducts />} />
                <Route path="/requests" element={<PurchaseRequests />} />
                <Route path="/orders" element={<MyOrders />} />
                <Route path="/order-tracking" element={<OrderTracking />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path = "/admin/userDetails" element={<Details/>}/>
            </Routes>
        </BrowserRouter>
    );
}
export default App;