"use client";
import Navbar from "@/components/NavBar";
import { Icon } from "@iconify-icon/react";
import Link from "next/link";
import { useState } from "react";

function CreateAcc() {
  const [Name, Setname] = useState("");
  const [Emailnew, Setemailnew] = useState("");
  const [Passnew, Setpassnew] = useState("");
  const [Passconfirm, Setpassconfirm] = useState("");
  const [showPassnew, Setshowpassnew] = useState(false);
  const [showPassconfirm, Setshowpassconfirm] = useState(false);
  const [Nameerror, Setnameerror] = useState("");
  const [Emailnewerror, Setemailnewerror] = useState("");
  const [Passnewerror, Setpassnewerror] = useState("");
  const [Passconfirmerror, Setpassconfirmerror] = useState("");
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const allowedDomainscreate = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
  ];
  const handlecreate = (e: React.FormEvent) => {
    e.preventDefault();
    const domaincreateemail = Emailnew.split("@")[1];
    Setnameerror("");
    Setemailnewerror("");
    Setpassnewerror("");
    Setpassconfirmerror("");
    let isValid = true;
    if (!Name) {
      Setnameerror("Please enter your name");
      isValid = false;
    }
    if (!Emailnew) {
      Setemailnewerror("Please enter your email");
      isValid = false;
    } else if (!allowedDomainscreate.includes(domaincreateemail)) {
      Setemailnewerror(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    } else if (!emailRegex.test(Emailnew)) {
      Setemailnewerror(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    }
    if (!Passnew) {
      Setpassnewerror("Please enter your new password");
    } else if (!passwordRegex.test(Passnew)) {
      Setpassnewerror(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    }
    if (!Passconfirm) {
      Setpassconfirmerror("Please enter your confirm password");
      isValid = false;
    } else if (!passwordRegex.test(Passconfirm)) {
      Setpassconfirmerror(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    } else if (Passconfirm !== Passnew) {
      Setpassconfirmerror("The passwords do not match.");
      isValid = false;
    }
    if (Name && Emailnew && Passnew && Passconfirm) {
      window.location.href = "/login";
      isValid = false;
    }

    if (isValid) {
      alert("kassssssssssobaaa");
    }
    localStorage.setItem("name", Name);
    localStorage.setItem("email", Emailnew);
    localStorage.setItem("Password", Passconfirm);
  };
  return (
    <section className="min-h-screen bg-cyan-950">
      <Navbar />
      <div className="flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-6">Log In</h2>

          <form className="space-y-2" onSubmit={handlecreate}>
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 font-medium text-gray-700">
                Name
              </label>

              <input
                type="text"
                id="text"
                value={Name}
                onChange={(e) => Setname(e.target.value)}
                placeholder="Enter your name"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              {Nameerror && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {Nameerror}
                </span>
              )}
            </div>
            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                id="email"
                value={Emailnew}
                onChange={(e) => Setemailnew(e.target.value)}
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />

              {Emailnewerror && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {Emailnewerror}
                </span>
              )}
            </div>

            {/*new Password */}
            <div className="flex flex-col">
              <label
                htmlFor="password"
                className="mb-2 font-medium text-gray-700"
              >
                New Password
              </label>

              <div className="relative">
                <input
                  type={showPassnew ? "text" : "password"}
                  id="password"
                  placeholder="Enter your new password"
                  value={Passnew}
                  onChange={(e) => Setpassnew(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />

                <button
                  type="button"
                  className="absolute right-4 top-7 -translate-y-1/2 text-gray-500 hover:text-cyan-600 transition"
                  onClick={() => Setshowpassnew(!showPassnew)}
                >
                  <Icon
                    className="text-2xl"
                    icon={showPassnew ? "mdi:eye" : "mdi:eye-off"}
                  ></Icon>
                </button>
              </div>

              {Passnewerror && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {Passnewerror}
                </span>
              )}
            </div>
            {/*new Password */}
            <div className="flex flex-col">
              <label
                htmlFor="password"
                className="mb-2 font-medium text-gray-700"
              >
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showPassconfirm ? "text" : "password"}
                  id="password"
                  value={Passconfirm}
                  onChange={(e) => Setpassconfirm(e.target.value)}
                  placeholder="Enter your confirm password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />

                <button
                  type="button"
                  className="absolute right-4 top-7 -translate-y-1/2 text-gray-500 hover:text-cyan-600 transition"
                  onClick={() => Setshowpassconfirm(!showPassconfirm)}
                >
                  <Icon
                    className="text-2xl"
                    icon={showPassconfirm ? "mdi:eye" : "mdi:eye-off"}
                  />
                </button>
              </div>

              {Passconfirmerror && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {Passconfirmerror}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="submit"
                className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition duration-300"
              >
                Log In
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
export default CreateAcc;
