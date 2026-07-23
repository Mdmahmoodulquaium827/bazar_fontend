import React from "react";
import { auth } from "../firebase";

export default function Profile() {

  // Get currently logged-in user
  const user = auth.currentUser;

  // Get name
  const name =
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "User";

  // Get email
  const email = user?.email || "";

  // Get initials
  // Example: MD. Mahmood Ul Quaium → MM
  // If no name: test@gmail.com → TE
  const initials = user?.displayName
    ? user.displayName
        .split(" ")
        .filter((word) => word.length > 0)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : user?.email
        ?.substring(0, 2)
        .toUpperCase();

  return (
    <div className="p-10">

      {/* Profile Card */}
      <div className="w-full max-w-xl border border-gray-200 rounded-2xl p-10 shadow-sm bg-white ml-30">

        {/* Title */}
        <div className="flex items-center text-center gap-3 ml-35 mb-5 ">

          <span className="text-2xl text-green-600">
            👤
          </span>

          <h2 className="text-2xl font-bold text-gray-900">
            Account Profile
          </h2>

        </div>

        {/* User Information */}
        <div className="flex items-center gap-5 ml-35">

          {/* Profile Circle */}
          <div
            className="w-15 h-15 rounded-full
                       bg-gradient-to-br from-green-700 to-green-300
                       flex items-center justify-center
                       text-white text-2xl font-bold"
          >
            {initials}
          </div>

          {/* Name and Email */}
          <div>

            <h3 className="text-lg font-bold text-gray-900">
              {name}
            </h3>

            <p className="text-gray-400 text-sm">
              {email}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}