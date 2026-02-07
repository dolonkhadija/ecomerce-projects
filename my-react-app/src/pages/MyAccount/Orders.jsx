// import { Link } from "react-router-dom";

// const Orders = () => {
//   const orders = [
//     { id: 1, status: "Delivered", total: 1000 },
//     { id: 2, status: "Processing", total: 1500 },
//   ];

//   return (
//     <div>
//       <h2 className="text-2xl font-semibold mb-6 mt-6">My Orders</h2>

//       <div className="space-y-4">
//         {orders.map((order) => (
//           <div
//             key={order.id}
//             className="border rounded-lg p-5 flex justify-between items-center"
//           >
//             <div>
//               <p className="font-semibold">Order #{order.id}</p>
//               <p className="text-sm text-gray-600">Status: {order.status}</p>
//               <p className="text-sm text-gray-600">Total: ৳{order.total}</p>
//             </div>

//             <Link
//               to={`/my-account/orders/${order.id}`}
//               className="text-blue-600 font-medium hover:underline"
//             >
//               View
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;

import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

const Orders = () => {
  const { orders } = useContext(UserContext);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 mt-6">My Orders</h2>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="border rounded-lg p-5 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-sm text-gray-600">Status: {order.status}</p>
                <p className="text-sm text-gray-600">Total: ৳{order.totalPrice}</p>
              </div>

              <Link
                to={`/myaccount/orders/${order.id}`}
                className="text-blue-600 font-medium hover:underline"
              >
                View
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
