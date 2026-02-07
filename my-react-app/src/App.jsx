
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";

import MyAccount from "./pages/MyAccount/MyAccount";
import Profile from "./pages/MyAccount/Profile";

import Orders from "./pages/MyAccount/Orders";
import OrderDetails from "./pages/MyAccount/OrderDetails";
import Address from "./pages/MyAccount/Address";

import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <CartProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="home" element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />

              {/* ✅ My Account */}
              <Route path="myaccount" element={<MyAccount />}>
                <Route index element={<Profile />} /> 
                 { <Route path="profile" element={<Profile />} /> }
                <Route path="orders" element={<Orders />} />
                <Route path="orders/:id" element={<OrderDetails />} />
                <Route path="address" element={<Address />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </CartProvider>
  );
}

export default App;

