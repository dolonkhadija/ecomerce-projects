
import React, { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { UserContext } from "../../context/UserContext"; // সঠিক path ঠিক করো

const MyAccount = () => {
  const { userData } = useContext(UserContext);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-3 bg-white border rounded-lg p-5 space-y-3">
          <NavLink to="profile" className="block font-medium hover:text-blue-600">
            My Profile
          </NavLink>
          <NavLink to="orders" className="block font-medium hover:text-blue-600">
            My Orders
          </NavLink>
          <NavLink to="address" className="block font-medium hover:text-blue-600">
            Address
          </NavLink>
        </aside>

        {/* Content */}
        <main className="col-span-12 md:col-span-9 bg-white border rounded-lg p-6">
          {/* তুমি এখানে userData দেখাতে পারো, উদাহরণস্বরূপ: */}
          <h2 className="text-xl font-semibold my-6">User Info</h2>
          <p><strong>Name:</strong> {userData.name || "No data"}</p>
          <p><strong>Email:</strong> {userData.email || "No data"}</p>
          <p><strong>Address:</strong> {userData.address || "No data"}</p>
          <p><strong>Phone:</strong> {userData.phone || "No data"}</p>

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MyAccount;
