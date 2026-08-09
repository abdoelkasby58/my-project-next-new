"use client";
import Navbar from "@/components/NavBar";
import { useState } from "react";

function ForgetPass() {
  const [emailForget, SetemailForget] = useState("");
  const [emailForgetError, SetemailForgetError] = useState("");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const allowedDomainsForget = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
  ];

  const handleSubmitForget = (e: React.FormEvent) => {
    e.preventDefault();
    let DomainForgetEmail = emailForget.split("@")[1];
    SetemailForgetError("");
    const SavedEmailForget = localStorage.getItem("email");
    let isValid = true;
    if (emailForget == "") {
      SetemailForgetError("Please enter your email address.");
      isValid = false;
    }
    if (!allowedDomainsForget.includes(DomainForgetEmail)) {
      SetemailForgetError("Please enter your email address.");
      isValid = false;
    } else if (SavedEmailForget !== emailForget) {
      SetemailForgetError("Email not found");
      isValid = false;
    }else{
      window.location.href = "/confirm-password";
    }

    if (isValid) {
      alert("Login Success ✅");
    }
    
  };
  return (
    <section className="min-h-screen bg-cyan-950">
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-center mb-6">
            Forgot Password
          </h2>
          <form className="space-y-5" onSubmit={handleSubmitForget}>
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={emailForget}
                onChange={(e) => SetemailForget(e.target.value)}
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              {emailForgetError && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {emailForgetError}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition duration-300"
            >
              Reset Password
            </button>
          </form>
          <p className="text-center mt-4">
            Remember your password?{" "}
            <a href="/login" className="text-cyan-600 hover:text-cyan-800">
              Log In
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
export default ForgetPass;
