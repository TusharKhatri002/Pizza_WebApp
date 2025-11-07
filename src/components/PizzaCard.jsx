// import { useCart } from "../context/CartContext";

// const PizzaCard = ({ pizza }) => {
//   const { addToCart } = useCart(); // Access cart functions

//   return (
//     <div className="w-105 h-85 bg-amber-500 shadow-lg rounded-xl overflow-hidden p-4 flex flex-col items-center transition-transform transform hover:scale-105">
//       <img
//         src={pizza.image}
//         alt={pizza.name}
//         className="w-full h-36 object-cover rounded-md"
//       />
//       <div className="mt-3 flex flex-col items-center flex-grow text-center">
//         <h2 className="text-lg font-semibold text-black">{pizza.name}</h2>
//         <p className="text-sm text-white font-medium">{pizza.description}</p>
//         <p className="text-lg font-bold text-yellow-300 mt-1">${pizza.price}</p>
//       </div>

//       {/* Add to Cart Button */}
//       <button
//         onClick={() => addToCart(pizza)}
//         className="mt-2 w-full py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-800 transition cursor-pointer"
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// };

// export default PizzaCard;



// // -----------------------------------------------------------------------


import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";


const PizzaCard = ({ pizza }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    navigate("/order-details");
  };


  return (
    <div className="bg-amber-500 shadow-xl rounded-xl p-4 flex flex-col 
                    items-center transition-transform hover:scale-105 
                    w-full sm:w-[280px] md:w-[300px]">

      {/* IMAGE */}
      <img
        src={pizza.image}
        alt={pizza.name}
        className="w-full h-40 object-cover rounded-lg"
      />

      {/* TITLE + DESCRIPTION */}
      <div className="mt-3 text-center flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-black">{pizza.name}</h2>
        <p className="text-sm text-white font-medium mt-1">{pizza.description}</p>
        <p className="text-lg font-extrabold text-yellow-300 mt-2">${pizza.price}</p>
      </div>

      {/* BUTTON */}
      <button
        // onClick={() => addToCart(pizza)}
        onClick={handlePlaceOrder}
        className="mt-4 w-full py-2 bg-red-700 text-white font-bold rounded-lg 
                   hover:bg-red-900 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default PizzaCard;

