// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { CartProvider } from "./context/CartContext";
// import "./App.css";
// import Home from "./pages/Home";
// import Menu from "./pages/Menu";
// import About from "./pages/About";
// import Checkout from "./pages/Checkout";
// import Contact from "./pages/Contact";
// import OrderTracking from "./pages/OrderTracking";
// import Cart from "./pages/Cart";
// import Navbar from "./components/Navbar"; 
// import Footer from "./components/Footer";
// import ConfirmOrder from "./pages/ConfirmOrder";


// function App() {
//   return (
//     <CartProvider className="width-[1400px]">
//       <Router>
//         <div className="min-h-screen flex flex-col">
//           <Navbar /> 
//           <div className="flex-grow">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/menu" element={<Menu />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/checkout" element={<Checkout />} />
//               <Route path="/contact" element={<Contact />} />
//               <Route path="/order-tracking" element={<OrderTracking />} />
//               <Route path="/cart" element={<Cart />} />
//               <Route path="/confirm-order" element={<ConfirmOrder />} />
//             </Routes>
//           </div>
//           <Footer />
//         </div>
//       </Router>
//     </CartProvider>
//   );
// }

// export default App;







// --------------------------------------------------------







import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import "./App.css";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import OrderTracking from "./pages/OrderTracking";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ConfirmOrder from "./pages/ConfirmOrder";
import OrderDetails from "./components/OrderDetails";

function App() {
  return (
    <CartProvider>
      <Router>
        {/* APP WRAPPER */}
        <div className="min-h-screen flex flex-col bg-gray-50">

          {/* NAVBAR */}
          <Navbar />

          {/* MAIN CONTENT */}
          <main className="flex-grow w-full px-3 sm:px-6 md:px-10 lg:px-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/order-tracking" element={<OrderTracking />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/confirm-order" element={<ConfirmOrder />} />
              <Route path="/order-details" element={<OrderDetails />} />
            </Routes>
          </main>

          {/* FOOTER */}
          <Footer />
        </div>  {/* ✅ This closes the wrapper div */}
      </Router> 
    </CartProvider>
  );
}

export default App;


