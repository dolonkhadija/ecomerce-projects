// import React from "react";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// const Layout = ({ children }) => {
//   return (
//     <>
//       {/* Header */}
//       <Navbar />

//       {/* Page Content */}
//       <main className="min-h-screen">
//         {children}
//       </main>

//       {/* Footer */}
//       <Footer />
//     </>
//   );
// };

// export default Layout;
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
  return (
    <>
      {/* Header */}
      <Navbar />

      {/* Page Content */}
      <main className="min-h-screen">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Layout;
