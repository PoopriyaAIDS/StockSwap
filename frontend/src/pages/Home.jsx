import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Welcome to StockSwap</h1>
      <button onClick={() => navigate("/register")}>Register</button>
      <button onClick={() => navigate("/login")}>Business Login</button>
      <button onClick={() => navigate("/admin/adminLogin")}>Admin Login</button>
    </div>
  );
}
export default Home;