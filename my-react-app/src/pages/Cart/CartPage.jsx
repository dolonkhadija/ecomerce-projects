import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border p-4 rounded"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-red-600 font-semibold">
                    {item.price} ৳ × {item.quantity} = {item.price * item.quantity} ৳
                  </p>

                  <div className="flex items-center mt-2 space-x-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-300 px-3 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-300 px-3 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-right">
            <h3 className="text-2xl font-bold">Total: {totalPrice} ৳</h3>
            <button
              onClick={() => navigate("/checkout")}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded font-bold"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;




           

