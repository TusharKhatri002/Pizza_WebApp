// import { Link } from "react-router-dom";
// import { FaCartPlus } from "react-icons/fa";
// import { CiPizza } from "react-icons/ci";
// import { useCart } from "../context/CartContext"; 

// const Navbar = () => {
//   const { cart } = useCart();

// // oklch(0.73 0.15 215.62)

//   return (
//     <nav className="bg-red-800 h-20 px-7 text-white shadow-md text-[18px] flex items-center "> 
//       <div className="container mx-auto flex justify-between items-center">
//         <h1 className="flex items-center gap-5 text-3xl font-bold">
//           <CiPizza className="text-6xl text-amber-500" />
//           LaPizzaria
//         </h1>
//         <ul className="flex justify-around items-center gap-8 font-semibold text-1.3xl cursor-pointer">
//           <li>
//             <Link
//               to="/"
//               className="hover:text-amber-100 hover:underline transition-all duration-300"
//             >
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/menu"
//               className="hover:text-amber-100 hover:underline transition-all duration-300"
//             >
//               Menu
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/about"
//               className="hover:text-amber-100 hover:underline transition-all duration-300"
//             >
//               About
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/contact"
//               className="hover:text-amber-100 hover:underline transition-all duration-300"
//             >
//               Contact
//             </Link>
//           </li>

          
//           <li className="relative flex items-center">
//             <Link
//               to="/cart"
//               className="text-3xl text-amber-500 transition-transform duration-300 hover:scale-110 hover:text-amber-200 "
//             >
//               <FaCartPlus />
//             </Link>

        
//             {cart.length > 0 && (
//               <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
//                 {cart.length}
//               </span>
//             )}
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




// // --------------------------------------------------



import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCartPlus, FaBars, FaTimes } from "react-icons/fa";
import { CiPizza } from "react-icons/ci";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-red-800 text-white shadow-md sticky top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="flex items-center gap-3 text-3xl font-bold">
          <CiPizza className="text-5xl text-amber-500" />
          LaPizzaria
        </h1>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {/* NAVIGATION LINKS */}
        <ul
          className={`absolute md:static left-0 top-20 w-full md:w-auto bg-red-800 md:bg-transparent md:flex md:items-center 
            flex-col md:flex-row gap-6 md:gap-10 font-semibold text-lg transition-all duration-300 
            ${open ? "flex py-6" : "hidden md:flex"}`}
        >
          <li>
            <Link to="/" onClick={() => setOpen(false)} className="hover:text-amber-200">
              Home
            </Link>
          </li>

          <li>
            <Link to="/menu" onClick={() => setOpen(false)} className="hover:text-amber-200">
              Menu
            </Link>
          </li>

          <li>
            <Link to="/about" onClick={() => setOpen(false)} className="hover:text-amber-200">
              About
            </Link>
          </li>

          <li>
            <Link to="/contact" onClick={() => setOpen(false)} className="hover:text-amber-200">
              Contact
            </Link>
          </li>

          {/* CART */}
          <li className="relative">
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="text-3xl text-amber-400 hover:scale-110 transition-transform"
            >
              <FaCartPlus />
            </Link>

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

