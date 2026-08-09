"use client";

import { Icon } from "@iconify-icon/react";
import { useState } from "react";
import Navbar from "@/components/NavBar";

import Link from "next/link";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  const allowedDomainsForget = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
  ];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let DomainForget = email.split("@")[1];
    setEmailError("");
    setPasswordError("");
    const SavedEmail = localStorage.getItem("email");
    const SavedPassword = localStorage.getItem("Password");
    let isValid = true;

    if (!allowedDomainsForget.includes(DomainForget)) {
      setEmailError("Please enter a valid email.");
      isValid = false;
    }
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email.");
      isValid = false;
    } else if (SavedEmail !== email) {
      setEmailError("Email not found");
      isValid = false;
    }

    if (!passwordRegex.test(password)) {
      setPasswordError(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    } else if (SavedPassword !== password) {
      setPasswordError("Password not found");
      isValid = false;
    }
    if (email && password) {
      window.location.href = "/";
      isValid = false;
    }
    if (isValid) {
      alert("Login Success ✅");
    }

  };

  return (
    <div className="min-h-screen bg-cyan-950">
      <Navbar />

      <div className="flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-6">Log In</h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />

              {emailError && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {emailError}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col">
              <label
                htmlFor="password"
                className="mb-2 font-medium text-gray-700"
              >
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-7 -translate-y-1/2 text-gray-500 hover:text-cyan-600 transition"
                >
                  <Icon
                    icon={showPassword ? "mdi:eye" : "mdi:eye-off"}
                    className="text-2xl"
                  />
                </button>
              </div>

              {passwordError && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {passwordError}
                </span>
              )}
            </div>
            <div>
              <Link
                href="/forget-password"
                className="text-cyan-600 hover:text-cyan-800 text-sm"
              >
                Forgot your password?
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="submit"
                className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition duration-300"
              >
                Log In
              </button>

              <Link href="/createacc" className="text-center  text-sm">
                Create new <span className="text-cyan-600">account</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
