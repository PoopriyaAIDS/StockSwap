import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import AdminLogin from "./pages/adminLogin";
import AdminDashboard from "./pages/adminDashboard";
import Profile from "./pages/profile";
import Marketplace from "./pages/marketplace";
import ProductDetails from "./pages/productDetails";
import AddProduct from "./pages/addproducts";
import MyProducts from "./pages/myproducts";
import PurchaseRequests from "./pages/purchaserequests";
import MyOrders from "./pages/myorder";
import OrderTracking from "./pages/ordertracking";
import Notifications from "./pages/notifications";
import Home from "./pages/Home";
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
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/my-products" element={<MyProducts />} />
                <Route path="/requests" element={<PurchaseRequests />} />
                <Route path="/orders" element={<MyOrders />} />
                <Route path="/order-tracking" element={<OrderTracking />} />
                <Route path="/notifications" element={<Notifications />} />
            </Routes>
        </BrowserRouter>
    );
}
export default App;