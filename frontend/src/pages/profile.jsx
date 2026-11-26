import { useState } from "react";
function Profile() {
    const [businessName, setBusinessName] = useSate("ABC");
    return(
        <>
         <div>Business Profile</div>
         <p>Business Name: {businessName}</p>
         <button onClick={() => setBusinessName("PMP")}>Update Business Name</button>
        </>
);
}
export default Profile;