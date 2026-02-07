import React from "react";

const PaypalCheckout = ({ amount, onSuccess, onError }) => {
  // এখানে তোমার PayPal integration হবে, এখন এটা simple simulate করছি

  const handlePay = () => {
    // 80% success simulate করছি
    if (Math.random() < 0.8) {
      onSuccess();
    } else {
      onError();
    }
  };

  return (
    <div className="p-6 border rounded shadow">
      <h3 className="text-xl font-semibold mb-4">PayPal Checkout</h3>
      <p>Amount to pay: ৳{amount}</p>
      <button
        onClick={handlePay}
        className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 rounded"
      >
        Pay with PayPal
      </button>
      <button
        onClick={() => onError()}
        className="mt-2 w-full bg-gray-300 hover:bg-gray-400 text-black py-3 rounded"
      >
        Cancel Payment
      </button>
    </div>
  );
};

export default PaypalCheckout;
