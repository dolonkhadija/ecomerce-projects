import React from "react";

const CreditCardCheckout = ({ amount, onSuccess, onError }) => {
  // এখানে তোমার Credit Card integration হবে, এখন এটা simple simulate করছি

  const handlePay = () => {
    // 85% success simulate করছি
    if (Math.random() < 0.85) {
      onSuccess();
    } else {
      onError();
    }
  };

  return (
    <div className="p-6 border rounded shadow">
      <h3 className="text-xl font-semibold mb-4">Credit Card Checkout</h3>
      <p>Amount to pay: ৳{amount}</p>
      <button
        onClick={handlePay}
        className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded"
      >
        Pay with Credit Card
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

export default CreditCardCheckout;
