// import React, { useContext } from "react";
// import { useParams } from "react-router-dom";
// import { UserContext } from "../../context/UserContext"; // বা যেখান থেকে তুমি অর্ডার ডাটা আনছো

// const OrderDetails = () => {
//   const { id } = useParams();
//   const { orders } = useContext(UserContext); // ধরছি orders এ সব অর্ডার গুলো আছে

//   // id দিয়ে অর্ডার খুঁজে বের করা
//   const order = orders.find(o => o.id === id);

//   if (!order) {
//     return <p>Order not found!</p>;
//   }

//   return (
//     <div>
//       <h2 className="text-2xl font-semibold mb-6">Order Details #{order.id}</h2>

//       <div className="border rounded-lg p-5 space-y-3">
//         <p><strong>Product:</strong> {order.productName}</p>
//         <p><strong>Quantity:</strong> {order.quantity}</p>
//         <p><strong>Total:</strong> ৳{order.totalPrice}</p>
//         <p>
//           <strong>Status:</strong>{" "}
//           <span className={order.status === "Delivered" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
//             {order.status}
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OrderDetails;

import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

const OrderDetails = () => {
  const { id } = useParams();
  const { orders } = useContext(UserContext);

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return <p>Order not found!</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Order Details #{order.id}</h2>

      <div className="border rounded-lg p-5 space-y-3">
        <p><strong>Product:</strong> {order.productName}</p>
        <p><strong>Quantity:</strong> {order.quantity}</p>
        <p><strong>Total:</strong> ৳{order.totalPrice}</p>
        <p>
          <strong>Status:</strong>{" "}
          <span className={order.status === "Delivered" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
            {order.status}
          </span>
        </p>
      </div>
    </div>
  );
};

export default OrderDetails;
