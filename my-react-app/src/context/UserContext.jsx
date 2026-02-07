// import React, { createContext, useState } from "react";

// export const UserContext = createContext();

// export const UserProvider = ({ children }) => {
//   const [userData, setUserData] = useState({
//     name: "",
//     email: "",
//     address: "",
//     phone: "",
//   });

//   return (
//     <UserContext.Provider value={{ userData, setUserData }}>
//       {children}
//     </UserContext.Provider>
//   );
// };


import React, { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  // এখানে orders state যোগ করলাম
  const [orders, setOrders] = useState([
    // এটা ডামি ডাটা, পরে তোমার বাস্তব অর্ডার ডাটা দিয়ে আপডেট করবে
    {
      id: "1",
      productName: "Demo Product 1",
      quantity: 2,
      totalPrice: 1000,
      status: "Delivered",
    },
    {
      id: "2",
      productName: "Demo Product 2",
      quantity: 1,
      totalPrice: 500,
      status: "Pending",
    },
  ]);

  return (
    <UserContext.Provider value={{ userData, setUserData, orders, setOrders }}>
      {children}
    </UserContext.Provider>
  );
};
