"use client";
import Navbar from "@/components/NavBar";
import { Icon } from "@iconify-icon/react";
import { useState } from "react";

function Confirmpassword() {
  const [NewPasssword, SetNewPassword] = useState("");
  const [ConPasssword, SetConPassword] = useState("");
  const [NewPassswordError, SetNewPasswordError] = useState("");
  const [ConPassswordError, SetConPasswordError] = useState("");
  const [showNewpassword, SetshowNewpassword] = useState(false);
  const [showConpassword, SetshowConpassword] = useState(false);
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  const HandleSubmitConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    SetNewPasswordError("");
    SetConPasswordError("");
    let isValid = true;
    if (!NewPasssword) {
      SetNewPasswordError("Please enter your password.");
      isValid = false;
    } else if (!passwordRegex.test(NewPasssword)) {
      SetNewPasswordError(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    }
    if (!ConPasssword) {
      SetConPasswordError("Please enter your password.");
      isValid = false;
    } else if (!passwordRegex.test(ConPasssword)) {
      SetConPasswordError(
        "Password must be at least 8 characters and contain uppercase, lowercase, and a number.",
      );
      isValid = false;
    } else if (NewPasssword !== ConPasssword) {
      SetConPasswordError("The passwords do not match.");
      isValid = false;
    } else {
      window.location.href = "/login";
    }
    localStorage.setItem("password", ConPasssword);
    if (isValid) {
      alert("khkhkhkhkhkhkh");
    }
  };
  return (
    <section className="min-h-screen bg-cyan-950">
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-center mb-6">
            Confirm Password
          </h2>
          <form className="space-y-5" onSubmit={HandleSubmitConfirm}>
            <div className="flex flex-col">
              <label
                htmlFor="newpass"
                className="mb-2 font-medium text-gray-700 capitalize"
              >
                new password
              </label>
              <div className="relative">
                <input
                  type={showNewpassword ? "text" : "password"}
                  id="newpass"
                  maxLength={10}
                  onChange={(e) => SetNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
                <button
                  type="button"
                  className="absolute right-4 top-7 -translate-y-1/2 text-gray-500 hover:text-cyan-600 transition"
                  onClick={() => SetshowNewpassword(!showNewpassword)}
                >
                  <Icon
                    className="text-2xl"
                    icon={showNewpassword ? "mdi:eye" : "mdi:eye-off"}
                  />
                </button>
              </div>
              {NewPassswordError && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {NewPassswordError}
                </span>
              )}
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="Conpass"
                className="mb-2 font-medium text-gray-700 capitalize"
              >
                confirm password
              </label>
              <div className="relative">
                <input
                  type={showConpassword ? "text" : "password"}
                  id="Conpass"
                  maxLength={10}
                  onChange={(e) => SetConPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => SetshowConpassword(!showConpassword)}
                  className="absolute right-4 top-7 -translate-y-1/2 text-gray-500 hover:text-cyan-600 transition"
                >
                  <Icon
                    icon={showConpassword ? "mdi:eye" : "mdi:eye-off"}
                    className="text-2xl"
                  />
                </button>
              </div>
              {ConPassswordError && (
                <span className="text-red-700 text-xs font-bold mt-1">
                  {ConPassswordError}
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
export default Confirmpassword;
