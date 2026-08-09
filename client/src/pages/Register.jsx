// src/pages/Register.jsx

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { toast } from "react-hot-toast";
import { registerUser } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const res = await registerUser(data);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        toast.success(res.data.message);

        navigate("/dashboard");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-2 md:p-6">

<div
  className="
    w-342.5
    max-w-400
    min-h-162.5
    bg-white
    rounded-3xl
    shadow-2xl
    shadow-slate-300/40
    overflow-hidden
    flex
  "
>

    {/* ================= LEFT - REGISTER FORM ================= */}
    <div
  className="
    w-full
   lg:w-125
    bg-white
    px-6
    md:px-10
    lg:px-12
    py-8
    md:py-10
    flex
    flex-col
    overflow-y-auto
  "
>

      {/* Header */}
      <div className=" max-w-md w-full mx-auto">

        <div className="text-center mb-8">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Create an Account
          </h1>

          <p className="text-gray-500 mt-3 text-sm">
            Join Expense Tracker
          </p>

        </div>


        {/* ================= FORM ================= */}

        <form
  onSubmit={handleSubmit(onSubmit)}
  className="px-5"
>

          {/* First Name */}
          <div className="mb-8">

            <label className="block text-sm font-medium text-gray-700 mb-5">
              First Name
            </label>

            <div className="relative">

             

              <input
                type="text"
                placeholder=""
                className={`w-full pl-11 pr-4 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.firstName
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
                {...register("firstName", {
                  required: "First Name is required",
                })}
              />

            </div>

            {errors.firstName && (
              <p className="text-red-500 text-xs ">
                {errors.firstName.message}
              </p>
            )}
                
          </div>


          {/* Last Name */}
           <div className="mb-8">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name
            </label>

            <div className="relative">

              <input
                type="text"
                placeholder=""
                className={`w-full pl-11 pr-4 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.lastName
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
                {...register("lastName", {
                  required: "Last Name is required",
                })}
              />

            </div>

            {errors.lastName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.lastName.message}
              </p>
            )}
                 
          </div>


          {/* Email */}
           <div className="mb-8">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <div className="relative">

              <input
                type="email"
                placeholder=""
                className={`w-full pl-11 pr-4 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.email
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
                {...register("email", {
                  required: "Email is required",
                })}
              />

            </div>

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
               
          </div>


          {/* Phone */}
          <div className="mb-8">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>

            <div className="relative">

              <input
                type="text"
                placeholder=""
                className={`w-full pl-11 pr-4 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.phone
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
                {...register("phone", {
                  required: "Phone Number is required",
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message: "Enter valid phone number",
                  },
                })}
              />

            </div>

            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">
                {errors.phone.message}
              </p>
            )}
               
          </div>


          {/* Password */}
          <div className="mb-8">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder=""
                className={`w-full pl-11 pr-11 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.password
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
              />

              <button
                type="button"
                className="absolute right-4 top-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
            
          </div>


          {/* Confirm Password */}
           <div className="mb-8">

           <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder=""
                className={`w-full pl-11 pr-4 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.confirmPassword
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) =>
                    value === password ||
                    "Passwords do not match",
                })}
              />
            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
             <br /> 
          </div>


          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-lg
            bg-linear-to-r from-blue-600 to-indigo-600
            hover:from-blue-700 hover:to-indigo-700
            text-white font-medium
            shadow-md hover:shadow-lg
            transition duration-300
            disabled:opacity-60 disabled:cursor-not-allowed"
          >

            {loading
              ? "Creating Account..."
              : "Register"}

          </button>

        </form>


        {/* Login */}
        <p className="text-center mt-6 text-sm text-gray-500">

          Already have an account?

          <Link
            to="/login"
            className="text-blue-600 font-medium ml-1 hover:underline"
          >
            Sign In.
          </Link>

        </p>

      </div>


      {/* Footer */}
      <div className="mt-auto pt-8 flex justify-between text-xs text-gray-400">

        <span>
          Copyright © 2025 Expense Tracker.
        </span>

        <span className="cursor-pointer hover:text-gray-600">
          Privacy Policy
        </span>

      </div>

    </div>


    {/* ================= RIGHT IMAGE SECTION ================= */}

<div className="hidden lg:block lg:w-200 relative overflow-hidden bg-blue-50">

  <img
  src="/Register.png"
  alt="Expense Tracker"
  className="
    w-full
    h-full
    object-cover
    object-center
    
  "
/>

  {/* Optional overlay */}

  <div
    className="
      absolute
      inset-0
      bg-linear-to-t
      from-blue-950/20
      via-transparent
      to-transparent
      pointer-events-none
    "
  />

</div>

   

  </div>

</div>
  );
};

export default Register;