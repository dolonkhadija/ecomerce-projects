import React, { useState, useContext } from "react";
import PaypalCheckout from "./PaypalCheckout";
import CreditCardCheckout from "./CreditCardCheckout";
import { UserContext } from "../../context/UserContext";

const CheckoutPage = () => {
  const { userData, setUserData } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: userData.name || "",
    email: userData.email || "",
    address: userData.address || "",
    phone: userData.phone || "",
    paymentMethod: "cod",
  });

  const [status, setStatus] = useState(null); // success, fail or null
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);

  // ইনপুট চেঞ্জ হ্যান্ডলার
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ভ্যালিডেশন ফাংশন
  const isPhoneValid = (phone) => {
    const phoneRegex = /^[0-9]{10,11}$/;
    return phoneRegex.test(phone.trim());
  };

  const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const isFormValid = () => {
    return (
      formData.name.trim() !== "" &&
      isEmailValid(formData.email) &&
      formData.address.trim() !== "" &&
      isPhoneValid(formData.phone)
    );
  };

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid()) {
      setStatus("fail");
      return;
    }

    // এখানে Context এ ডেটা আপডেট করো
    setUserData({
      name: formData.name,
      email: formData.email,
      address: formData.address,
      phone: formData.phone,
    });

    if (formData.paymentMethod === "cod") {
      setStatus("success");
    } else {
      setShowPaymentGateway(true);
    }
  };

  // পেমেন্ট সফল হলে কলব্যাক
  const handlePaymentSuccess = () => {
    setStatus("success");
    setShowPaymentGateway(false);
  };

  // পেমেন্ট ব্যর্থ হলে কলব্যাক
  const handlePaymentFail = () => {
    setStatus("fail");
    setShowPaymentGateway(false);
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>

      {status === "success" && (
        <div className="bg-green-100 text-green-700 p-4 rounded">
          Your order was successful! Thank you for shopping.
        </div>
      )}
      {status === "fail" && (
        <div className="bg-red-100 text-red-700 p-4 rounded">
          Sorry, your order could not be processed. Please check your details and try again.
        </div>
      )}

      {!status && !showPaymentGateway && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="cod">Cash on Delivery</option>
              <option value="card">Credit Card</option>
              <option value="paypal">PayPal</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold"
          >
            Place Order
          </button>
        </form>
      )}

      {/* পেমেন্ট গেটওয়ে */}
      {showPaymentGateway && formData.paymentMethod === "paypal" && (
        <PaypalCheckout
          amount={1000} // এখানে তোমার total price বসাবে
          onSuccess={handlePaymentSuccess}
          onError={handlePaymentFail}
          formData={formData}
        />
      )}

      {showPaymentGateway && formData.paymentMethod === "card" && (
        <CreditCardCheckout
          amount={1000} // এখানে তোমার total price বসাবে
          onSuccess={handlePaymentSuccess}
          onError={handlePaymentFail}
          formData={formData}
        />
      )}
    </div>
  );
};

export default CheckoutPage;








 

  

