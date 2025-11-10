'use client';

import { useUser, useAuth } from "@clerk/nextjs";
import { useState } from "react";
import Skeleton,{SkeletonTheme} from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';

export default function UserProfile() {
  const { user } = useUser();
  const { signOut } = useAuth(); // correct hook for signing out
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  if (!user) return (
    <div className="text-center mt-10">
        <SkeletonTheme baseColor="#cbd5e1" highlightColor="#f8fafc">
          <div className="bg-white shadow-lg rounded-2xl p-6 w-80 mx-auto flex flex-col items-center animate-pulse">
            {/* Avatar */}
            <Skeleton circle width={96} height={96} className="mb-4" />
            {/* Name */}
            <Skeleton width={150} height={24} className="mb-2" />
            {/* Email */}
            <Skeleton width={200} height={16} className="mb-4" />
            {/* Logout button */}
            <Skeleton width={100} height={36} className="rounded-lg" />
          </div>
        </SkeletonTheme>
  </div>
  )

  const handleLogoutClick = (e) => {
    e.stopPropagation();
    setShowLogoutPopup(true);
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    setShowLogoutPopup(false);
  };

  const handleConfirmLogout = async () => {
    await signOut(); // actually logs the user out
  };

  return (
    <div className="relative w-full">
      <div className="bg-white shadow-lg rounded-2xl hover:scale-110 hover:shadow-xl transition duration-300 p-6 w-1/3 mx-auto">
        <div className="flex flex-col items-center">
          <img
            src={user.imageUrl}
            alt="User Avatar"
            className="w-24 h-24 rounded-full shadow-md mb-4"
          />
          <h2 className="text-2xl font-semibold text-gray-800 mb-1">
            {user.fullName || "No Name Provided"}
          </h2>
          <p className="text-gray-500 mb-3">{user.primaryEmailAddress?.emailAddress}</p>
        </div>
         <div className="flex justify-center">
      <button
            onClick={handleLogoutClick}
            className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold cursor-pointer hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div> 

      {showLogoutPopup && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={() => setShowLogoutPopup(false)} // close when clicking outside
        >
          <div
            className="bg-white rounded-xl text-black p-6 w-80 shadow-lg"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <h3 className="text-lg mb-4">Do you really want to logout?</h3>
            <div className="flex justify-end gap-4">
              <button
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg cursor-pointer bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 rounded-lg cursor-pointer bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
