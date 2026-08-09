// src/pages/Login.jsx

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { loginUser } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const res = await loginUser(data);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        toast.success(res.data.message);

        navigate("/dashboard");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

  <div className="max-w-full bg-white rounded-2xl shadow-xl p-8"></div>
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

  <div className="text-center mb-8">

    <h1 className="text-3xl font-bold text-blue-600">
      Expense Tracker
    </h1>

    <p className="text-gray-500 mt-2">
      Login to continue
    </p>

  </div>

  <form
    onSubmit={handleSubmit(onSubmit)}
    className="px-5"
  >

    {/* Email */}
    <div className="mb-8">

      <label className="block font-medium text-gray-700 mb-2">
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
        <p className="text-red-500 text-sm mt-1">
          {errors.email.message}
        </p>
      )}

    </div>


    {/* Password */}
    <div className="mb-8">

      <label className="block font-medium text-gray-700 mb-2">
        Password
      </label>

      <div className="relative">

        <input
          type={showPassword ? "text" : "password"}
          placeholder=""
          className={`w-full pl-11 pr-4 py-3 border rounded-lg
                outline-none transition
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                ${
                  errors.email
                    ? "border-red-500"
                    : "border-gray-200"
                }`}
          {...register("password", {
            required: "Password is required",
          })}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-0.5 text-gray-500"
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>

      </div>

      {errors.password && (
        <p className="text-red-500 text-sm mt-1">
          {errors.password.message}
        </p>
      )}

    </div>


    {/* Login Button */}
    <button
      type="submit"
      disabled={loading}
      className="w-full mt-2 py-3 rounded-lg
            bg-gradient-to-r from-blue-600 to-indigo-600
            hover:from-blue-700 hover:to-indigo-700
            text-white font-medium
            shadow-md hover:shadow-lg
            transition duration-300
            disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? "Logging In..." : "Login"}
    </button>

  </form>

  <p className="text-center mt-6 text-gray-600">

    Don't have an account?

    <Link
      to="/register"
      className="text-blue-600 ml-2 font-semibold"
    >
      Register
    </Link>

  </p>

</div>
</div>
  )
};

export default Login;