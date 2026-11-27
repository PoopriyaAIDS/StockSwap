import { useNavigate } from "react";
import { useState } from "react";
function Profile() {
    const navigate = useNavigate();
    const [businessName, setBusinessName] = useState("ABC");
    return(
        <>
         <div>Business Profile</div>
         <p>Business Name: {businessName}</p>
         <button onClick={() => setBusinessName("PMP")}>Update Business Name</button>
         <br ></br>
         <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </>
);
}
export default Profile;