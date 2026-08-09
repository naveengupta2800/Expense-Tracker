// src/pages/Profile.jsx

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

import {
  FaUser,
  FaCamera,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaLock,
  FaSignOutAlt,
  FaSave,
  FaEdit,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Loader from "../components/Loader";

import {
  getProfile,
  updateProfile,
  changePassword,
  logoutUser,
} from "../services/authService";

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordLoading, setPasswordLoading] =
    useState(false);

  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    currency: "INR",
  });

  const [profileImage, setProfileImage] =
    useState(null);

  const [previewImage, setPreviewImage] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [passwordData, setPasswordData] =
    useState({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  // =====================================================
  // FETCH PROFILE
  // =====================================================

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const res = await getProfile();

      if (res.data.success) {
        const profile = res.data.user;

        setUser(profile);

        setFormData({
          firstName: profile.firstName || "",
          lastName: profile.lastName || "",
          email: profile.email || "",
          phone: profile.phone || "",
          currency: profile.currency || "INR",
        });

        if (profile.profileImage) {
          setPreviewImage(
            `http://localhost:5000/uploads/${profile.profileImage}`
          );
        }
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to load profile"
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INPUT HANDLER
  // =====================================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================================
  // IMAGE HANDLER
  // =====================================================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(
        "Please select a valid image file"
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error(
        "Image size should be less than 5MB"
      );
      return;
    }

    setProfileImage(file);

    const imageURL = URL.createObjectURL(file);

    setPreviewImage(imageURL);
  };

  // =====================================================
  // UPDATE PROFILE
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = new FormData();

      data.append(
        "firstName",
        formData.firstName
      );

      data.append(
        "lastName",
        formData.lastName
      );

      data.append(
        "phone",
        formData.phone
      );

      data.append(
        "currency",
        formData.currency
      );

      if (profileImage) {
        data.append(
          "profileImage",
          profileImage
        );
      }

      const res = await updateProfile(data);

      if (res.data.success) {
        toast.success(
          res.data.message ||
            "Profile Updated Successfully"
        );

        setUser(res.data.user);

        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        setProfileImage(null);

        if (res.data.user.profileImage) {
          setPreviewImage(
            `http://localhost:5000/uploads/${res.data.user.profileImage}`
          );
        }
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Profile Update Failed"
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // PASSWORD HANDLER
  // =====================================================

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================================
  // CHANGE PASSWORD
  // =====================================================

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (
      !passwordData.oldPassword ||
      !passwordData.newPassword
    ) {
      toast.error(
        "Please fill all password fields"
      );
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      toast.error(
        "New passwords do not match"
      );
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error(
        "New password must be at least 6 characters"
      );
      return;
    }

    try {
      setPasswordLoading(true);

      const res = await changePassword({
        oldPassword:
          passwordData.oldPassword,

        newPassword:
          passwordData.newPassword,
      });

      if (res.data.success) {
        toast.success(
          res.data.message ||
            "Password Changed Successfully"
        );

        setPasswordData({
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        });

        setShowPassword(false);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Password Change Failed"
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    try {
      await logoutUser();
    } catch (err) {
      // Even if backend logout fails,
      // remove local authentication.
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/login";
    }
  };

  if (loading) {
    return <Loader />;
  }

  const fullName =
    `${formData.firstName} ${formData.lastName}`.trim();

  const initials =
    `${formData.firstName?.charAt(0) || ""}${formData.lastName?.charAt(0) || ""}`
      .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-blue-100
              text-blue-600
              flex
              items-center
              justify-center
              border
              border-blue-200
              shadow-sm
            "
          >
            <FaUser className="text-xl" />
          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-800">
              Profile
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Manage your personal information and account
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          PROFILE HERO
      ====================================================== */}

      <div
        className="
          bg-gradient-to-br
          from-blue-600
          via-blue-700
          to-indigo-700
          rounded-2xl
          p-6
          md:p-8
          text-white
          shadow-xl
          shadow-blue-100
          mb-6
        "
      >

        <div className="flex flex-col md:flex-row md:items-center gap-6">

          {/* Profile Image */}

          <div className="relative self-start">

            <div
              className="
                w-28
                h-28
                rounded-3xl
                bg-white/20
                border-4
                border-white/30
                flex
                items-center
                justify-center
                overflow-hidden
                shadow-lg
              "
            >

              {previewImage ? (

                <img
                  src={previewImage}
                  alt="Profile"
                  className="
                    w-full
                    h-full
                    object-cover
                  "
                />

              ) : (

                <span className="text-3xl font-bold">
                  {initials || "U"}
                </span>

              )}

            </div>

            {/* Camera */}

            <label
              className="
                absolute
                -bottom-2
                -right-2
                w-10
                h-10
                rounded-xl
                bg-white
                text-blue-600
                flex
                items-center
                justify-center
                cursor-pointer
                shadow-lg
                hover:scale-110
                transition
              "
            >

              <FaCamera />

              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

          </div>


          {/* User Details */}

          <div className="flex-1">

            <div className="flex flex-wrap items-center gap-3">

              <h2 className="text-2xl md:text-3xl font-bold">
                {fullName || "User"}
              </h2>

              <span
                className="
                  inline-flex
                  items-center
                  gap-1
                  px-3
                  py-1
                  rounded-full
                  bg-white/15
                  border
                  border-white/20
                  text-xs
                "
              >
                <FaCheckCircle />
                Active Account
              </span>

            </div>

            <p className="text-blue-100 mt-2">
              {formData.email}
            </p>

            <p className="text-blue-200 text-sm mt-1">
              Member since{" "}
              {user?.createdAt
                ? new Date(
                    user.createdAt
                  ).toLocaleDateString(
                    "en-IN",
                    {
                      month: "long",
                      year: "numeric",
                    }
                  )
                : "Recently"}
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          PERSONAL INFORMATION
      ====================================================== */}

      <form onSubmit={handleSubmit}>

        <div
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            shadow-sm
            p-6
            mb-6
          "
        >

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-xl font-bold text-slate-800">
                Personal Information
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Update your personal details
              </p>

            </div>

            <div
              className="
                w-10
                h-10
                rounded-xl
                bg-blue-100
                text-blue-600
                flex
                items-center
                justify-center
              "
            >
              <FaEdit />
            </div>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* First Name */}

            <div>

              <label className="block text-sm font-medium text-slate-600 mb-2">
                First Name
              </label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  outline-none
                  focus:bg-white
                  focus:border-blue-500
                  focus:ring-4
                  focus:ring-blue-100
                  transition-all
                "
              />

            </div>


            {/* Last Name */}

            <div>

              <label className="block text-sm font-medium text-slate-600 mb-2">
                Last Name
              </label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  outline-none
                  focus:bg-white
                  focus:border-blue-500
                  focus:ring-4
                  focus:ring-blue-100
                  transition-all
                "
              />

            </div>


            {/* Email */}

            <div>

              <label className="block text-sm font-medium text-slate-600 mb-2">
                Email Address
              </label>

              <div className="relative">

                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="
                    w-full
                    pl-11
                    pr-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-100
                    text-slate-500
                    cursor-not-allowed
                    outline-none
                  "
                />

              </div>

              <p className="text-xs text-slate-400 mt-1.5">
                Email cannot be changed
              </p>

            </div>


            {/* Phone */}

            <div>

              <label className="block text-sm font-medium text-slate-600 mb-2">
                Phone Number
              </label>

              <div className="relative">

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    pl-11
                    pr-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    outline-none
                    focus:bg-white
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                    transition-all
                  "
                />

              </div>

            </div>


            {/* Currency */}

            <div className="md:col-span-2">

              <label className="block text-sm font-medium text-slate-600 mb-2">
                Currency
              </label>

              <div className="relative">

                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="
                    w-full
                    pl-11
                    pr-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    outline-none
                    cursor-pointer
                    focus:bg-white
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                    transition-all
                  "
                >

                  <option value="INR">
                    INR - Indian Rupee (₹)
                  </option>

                  <option value="USD">
                    USD - US Dollar ($)
                  </option>

                  <option value="EUR">
                    EUR - Euro (€)
                  </option>

                  <option value="GBP">
                    GBP - British Pound (£)
                  </option>

                </select>

              </div>

            </div>

          </div>


          {/* Save */}

          <div className="flex justify-end mt-6 pt-5 border-t border-slate-100">

           <button
  type="submit"
  disabled={saving}
  className="
    group
    relative
    flex
    items-center
    gap-3
    px-5
    py-3
    rounded-xl
    bg-blue-600
    hover:bg-blue-700
    text-white
    font-medium
    border
    border-blue-500
    shadow-lg
    shadow-blue-200
    hover:shadow-blue-300
    hover:-translate-y-0.5
    active:scale-95
    disabled:opacity-60
    disabled:cursor-not-allowed
    transition-all
    duration-200
    overflow-hidden
  "
>
  {!saving && (
    <span
      className="
        absolute
        inset-0
        bg-white/10
        translate-x-[-100%]
        group-hover:translate-x-[100%]
        transition-transform
        duration-700
      "
    />
  )}

  <span
    className="
      relative
      w-8
      h-8
      rounded-lg
      bg-white/20
      flex
      items-center
      justify-center
      border
      border-white/20
    "
  >
    {saving ? (
      <span
        className="
          w-4
          h-4
          border-2
          border-white/40
          border-t-white
          rounded-full
          animate-spin
        "
      />
    ) : (
      <FaSave />
    )}
  </span>

  <span className="relative">
    {saving ? "Saving..." : "Save Changes"}
  </span>
</button>

          </div>

        </div>

      </form>


      {/* =====================================================
          SECURITY
      ====================================================== */}

      <div
        className="
          bg-white
          border
          border-slate-200
          rounded-2xl
          shadow-sm
          p-6
          mb-6
        "
      >

        <div className="flex items-center gap-3 mb-6">

          <div
            className="
              w-10
              h-10
              rounded-xl
              bg-purple-100
              text-purple-600
              flex
              items-center
              justify-center
            "
          >
            <FaShieldAlt />
          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Security
            </h2>

            <p className="text-sm text-slate-400 mt-1">
              Keep your account secure
            </p>

          </div>

        </div>


        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-4
            p-4
            rounded-xl
            bg-slate-50
            border
            border-slate-100
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-10
                h-10
                rounded-lg
                bg-purple-100
                text-purple-600
                flex
                items-center
                justify-center
              "
            >
              <FaLock />
            </div>

            <div>

              <h3 className="font-semibold text-slate-700">
                Password
              </h3>

              <p className="text-xs text-slate-400 mt-1">
                Change your account password
              </p>

            </div>

          </div>

         <button
  type="button"
  onClick={() => setShowPassword(true)}
  className="
    group
    relative
    flex
    items-center
    gap-3
    px-5
    py-3
    rounded-xl
    bg-purple-600
    hover:bg-purple-700
    text-white
    font-medium
    border
    border-purple-500
    shadow-lg
    shadow-purple-200
    hover:shadow-purple-300
    hover:-translate-y-0.5
    active:scale-95
    transition-all
    duration-200
    overflow-hidden
  "
>
  {/* Shine effect */}

  <span
    className="
      absolute
      inset-0
      bg-white/10
      translate-x-[-100%]
      group-hover:translate-x-[100%]
      transition-transform
      duration-700
    "
  />

  {/* Icon Box */}

  <span
    className="
      relative
      w-8
      h-8
      rounded-lg
      bg-white/20
      flex
      items-center
      justify-center
      border
      border-white/20
    "
  >
    <FaLock />
  </span>

  {/* Button Text */}

  <span className="relative">
    Change Password
  </span>
</button>

        </div>

      </div>


      {/* =====================================================
          LOGOUT
      ====================================================== */}

      <div
        className="
          bg-white
          border
          border-red-100
          rounded-2xl
          shadow-sm
          p-6
        "
      >

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <h2 className="font-bold text-slate-800">
              Sign out of your account
            </h2>

            <p className="text-sm text-slate-400 mt-1">
              You can sign back in anytime using your credentials.
            </p>

          </div>

          <button
  type="button"
  onClick={handleLogout}
  className="
    group
    relative
    flex
    items-center
    gap-3
    px-5
    py-3
    rounded-xl
    bg-red-600
    hover:bg-red-700
    text-white
    font-medium
    border
    border-red-500
    shadow-lg
    shadow-red-200
    hover:shadow-red-300
    hover:-translate-y-0.5
    active:scale-95
    transition-all
    duration-200
    overflow-hidden
  "
>
  {/* Shine effect */}

  <span
    className="
      absolute
      inset-0
      bg-white/10
      translate-x-[-100%]
      group-hover:translate-x-[100%]
      transition-transform
      duration-700
    "
  />

  {/* Icon Box */}

  <span
    className="
      relative
      w-8
      h-8
      rounded-lg
      bg-white/20
      flex
      items-center
      justify-center
      border
      border-white/20
    "
  >
    <FaSignOutAlt />
  </span>

  {/* Button Text */}

  <span className="relative">
    Logout
  </span>
</button>

        </div>

      </div>


      {/* =====================================================
          CHANGE PASSWORD MODAL
      ====================================================== */}

      {showPassword && (

        <div
          className="
            fixed
            inset-0
            z-50
            bg-black/50
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-4
          "
        >

          <div
            className="
              bg-white
              w-full
              max-w-md
              rounded-2xl
              shadow-2xl
              overflow-hidden
              animate-[fadeIn_0.2s_ease-in-out]
            "
          >

            {/* Modal Header */}

            <div
              className="
                bg-gradient-to-r
                from-purple-600
                to-indigo-600
                p-5
                text-white
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-white/20
                    flex
                    items-center
                    justify-center
                  "
                >
                  <FaLock />
                </div>

                <div>

                  <h2 className="text-lg font-bold">
                    Change Password
                  </h2>

                  <p className="text-xs text-purple-100 mt-1">
                    Update your account password
                  </p>

                </div>

              </div>

            </div>


            {/* Form */}

            <form
              onSubmit={handleChangePassword}
              className="p-6 space-y-4"
            >

              {/* Old Password */}

              <div>

                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Current Password
                </label>

                <input
                  type="password"
                  name="oldPassword"
                  value={
                    passwordData.oldPassword
                  }
                  onChange={
                    handlePasswordChange
                  }
                  placeholder="Enter current password"
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    outline-none
                    focus:bg-white
                    focus:border-purple-500
                    focus:ring-4
                    focus:ring-purple-100
                  "
                />

              </div>


              {/* New Password */}

              <div>

                <label className="block text-sm font-medium text-slate-600 mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  name="newPassword"
                  value={
                    passwordData.newPassword
                  }
                  onChange={
                    handlePasswordChange
                  }
                  placeholder="Enter new password"
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    outline-none
                    focus:bg-white
                    focus:border-purple-500
                    focus:ring-4
                    focus:ring-purple-100
                  "
                />

              </div>


              {/* Confirm Password */}

              <div>

                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={
                    passwordData.confirmPassword
                  }
                  onChange={
                    handlePasswordChange
                  }
                  placeholder="Confirm new password"
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    outline-none
                    focus:bg-white
                    focus:border-purple-500
                    focus:ring-4
                    focus:ring-purple-100
                  "
                />

              </div>


              {/* Buttons */}

              <div className="flex gap-3 pt-3">

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(false)
                  }
                  className="
                    flex-1
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    text-slate-600
                    font-medium
                    hover:bg-slate-50
                    transition
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="
                    flex-1
                    px-4
                    py-3
                    rounded-xl
                    bg-purple-600
                    hover:bg-purple-700
                    text-white
                    font-medium
                    disabled:opacity-60
                    transition
                  "
                >
                  {passwordLoading
                    ? "Updating..."
                    : "Update Password"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default Profile;