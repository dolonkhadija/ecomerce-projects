import React, { useContext, useState, useEffect } from "react";
import { UserContext } from "../../context/UserContext";

const Profile = () => {
  const { userData, setUserData } = useContext(UserContext);

  // লোকালি formData রাখব যাতে ইউজার আপডেট করতে পারে
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  // userData আসার সাথে সাথে formData আপডেট করব
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        address: userData.address || "",
        phone: userData.phone || "",
      });
    }
  }, [userData]);

  // input change handle
  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  // form submit handle
  const handleSubmit = (e) => {
    e.preventDefault();
    // userData update করার জন্য setUserData কল করো
    setUserData(formData);
    alert("Profile updated successfully!");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold my-6">My Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium">Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;


