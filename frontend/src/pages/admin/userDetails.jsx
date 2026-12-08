import API from "../../components/FormSchema/api";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
function Details() {
    const navigate = useNavigate();
    const [userdata, setUserdata] = useState([])
    
        const getdata = async() => {
            try{
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getusers", {
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                })
                if(response.data.success === true){
                    setUserdata(response.data.data)
                }else{
                    console.log(response.data.message)
                }
            }catch(error){
                console.log(error.response.data)
            }
        };
        useEffect(() => {
            getdata();
        },[])
        
   

    return (
        <>
        {userdata.length>0 ? (
        <div>
            <h1>Admin Dashboard</h1>
            
            
            <h2>Admin Modules</h2>
            <button onClick={() => navigate("/admin/businesses")}>Manage Businesses</button>
            <button onClick={() => navigate("/admin/verification")}>Business Verification</button>
            <button onClick={() => navigate("/admin/products")}>Manage Products</button>
            <button onClick={() => navigate("/admin/orders")}>Manage Orders</button>
            <table>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>User ID</th>
                        <th>Business Name</th>
                        <th>Owner Name</th> 
                        <th>Email</th>
                        <th>Phone</th>  
                        <th>Delete</th>                 </tr>
                </thead>
                <tbody>
                    {userdata.map((user, index) =>(
                        <tr key = {user._id}>
                            <td>{index + 1}</td>
                            <td>{user._id}</td>
                            <td>{user.businessName}</td>
                            <td>{user.ownerName}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>
                                <button onClick={() => 
                                    handledelete(user._id)}>Delete</button>
                                
                            </td>

                        </tr>
                        ))}
                </tbody>
            </table>
        </div>
        ):(
            <div>No user data to display</div>
        )}
        </>
    );
}
export default Details;