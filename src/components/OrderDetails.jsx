import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const OrderDetails = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Order Details:", data);

    // Save details before redirecting
    localStorage.setItem("orderUserDetails", JSON.stringify(data));

    // Go to confirm order page
    navigate("/confirm-order");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 mb-20 bg-white shadow-xl p-8 rounded-2xl">
      <h1 className="text-3xl font-bold text-center text-red-700 mb-6">
        Enter Delivery Details
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        {/* Name */}
        <div>
          <label className="font-semibold text-gray-700">Full Name</label>
          <input
            type="text"
            {...register("name", { required: true })}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
            placeholder="Enter your full name"
          />
          {errors.name && <p className="text-red-600 text-sm">Name is required</p>}
        </div>

        {/* Mobile */}
        <div>
          <label className="font-semibold text-gray-700">Mobile Number</label>
          <input
            type="tel"
            {...register("mobile", { required: true, minLength: 10 })}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
            placeholder="Enter mobile number"
          />
          {errors.mobile && <p className="text-red-600 text-sm">Valid mobile is required</p>}
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold text-gray-700">Email Address</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
            placeholder="Enter email address"
          />
          {errors.email && <p className="text-red-600 text-sm">Email is required</p>}
        </div>

        {/* Address */}
        <div>
          <label className="font-semibold text-gray-700">Full Address</label>
          <textarea
            {...register("address", { required: true })}
            className="w-full mt-1 p-3 border rounded-lg h-24 focus:ring-2 focus:ring-red-600 outline-none"
            placeholder="House No, Street, Landmark"
          ></textarea>
          {errors.address && <p className="text-red-600 text-sm">Address is required</p>}
        </div>

        {/* Pincode */}
        <div>
          <label className="font-semibold text-gray-700">Pincode</label>
          <input
            type="text"
            {...register("pincode", { required: true })}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
            placeholder="Enter pincode"
          />
          {errors.pincode && <p className="text-red-600 text-sm">Pincode is required</p>}
        </div>

        {/* City + State */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="font-semibold text-gray-700">City</label>
            <input
              type="text"
              {...register("city", { required: true })}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
              placeholder="Enter city"
            />
            {errors.city && <p className="text-red-600 text-sm">City is required</p>}
          </div>

          <div>
            <label className="font-semibold text-gray-700">State</label>
            <input
              type="text"
              {...register("state", { required: true })}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
              placeholder="Enter state"
            />
            {errors.state && <p className="text-red-600 text-sm">State is required</p>}
          </div>
        </div>

        {/* Extra Instructions */}
        <div>
          <label className="font-semibold text-gray-700">Delivery Instructions (Optional)</label>
          <textarea
            {...register("instructions")}
            className="w-full mt-1 p-3 border rounded-lg h-20 focus:ring-2 focus:ring-red-600 outline-none"
            placeholder="Any special request?"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-red-700 text-white py-3 rounded-lg text-lg font-bold hover:bg-red-900 transition-all duration-300"
        >
          Continue to Confirm Order
        </button>
      </form>
    </div>
  );
};

export default OrderDetails;
