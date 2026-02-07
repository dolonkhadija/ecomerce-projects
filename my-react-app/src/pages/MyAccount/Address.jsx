import React, { useContext } from "react";
import { UserContext } from "../../context/UserContext";

const Address = () => {
  const { userData } = useContext(UserContext);

  return (
    <div>
      <h2 className="text-2xl font-semibold my-6">My Address</h2>
      {userData.address ? (
        <div>
          <p>{userData.address}</p>
          <p><strong>Name:</strong> {userData.name|| "No Name"}</p>
           <p><strong>Email:</strong> {userData.email || "No phone number"}</p>
          <p><strong>Phone:</strong> {userData.phone || "No phone number"}</p>
        </div>
      ) : (
        <p>No address found. Please update your profile.</p>
      )}
    </div>
  );
};

export default Address;
