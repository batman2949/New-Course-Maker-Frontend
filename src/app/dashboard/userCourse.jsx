'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export function UserCourse() {
  const [course, setCourse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clickLoading, setClickLoading] = useState(false); // loader for click
  const router = useRouter();
  const { getToken } = useAuth();

  const userCourseData = async () => {
    setLoading(true);
    const token = await getToken();
    const response = await fetch("http://localhost:5052/course/getCourses", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    const data = await response.json();
    setCourse(data.courseData);
    setLoading(false);
  };

  useEffect(() => {
    userCourseData();
  }, []);

  const handleCourseClick = async (element) => {
    setClickLoading(true); // show black screen loader
    try {
      const token = await getToken();
      const response = await fetch("http://localhost:5052/userHistory/progress", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ courseId: element._id })
      });

      if (response.ok) {
        toast.success("Loading...");
      }

      router.push(`/c/${element._id}`);
    } catch (err) {
      console.error("Error updating progress:", err);
      toast.error("Failed to update progress");
      setClickLoading(false);
    }
  };

  return (
    <div className="p-3 relative">

      {loading ? (
        // Initial Spinner Loader
        <div className="flex justify-center items-center h-40">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-8 justify-center">
          
      {/* Click Loader */}
      {clickLoading && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 bg-opacity-80">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
          {course.length > 0 ? (
            course.map((element) => (
              <div
                key={element._id}
                className="w-full hover:scale-110 sm:w-[45%] lg:w-[30%] bg-white hover:bg-purple-50 border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col"
                onClick={() => handleCourseClick(element)}
              >
                {/* Card Content */}
                <div className="p-6 flex-1 bg-purple-50">
                  <h3 className="text-lg md:text-xl font-bold text-indigo-700 truncate text-center mb-3">
                    {element.title}
                  </h3>
                  <p className="text-sm text-gray-700 mb-1">
                    <span className="font-semibold text-indigo-600">Topic:</span> {element.topic}
                  </p>
                  <p className="text-sm text-gray-700 mb-1">
                    <span className="font-semibold text-indigo-600">Chapters:</span> {element.noOfChapters}
                  </p>
                  <p className="text-xs text-gray-500 mt-4">
                    Created At: {new Date(element.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Action Button */}
                <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800 text-white font-semibold text-center py-3 rounded-b-2xl hover:from-indigo-500 hover:to-indigo-700 transition-all duration-200 shadow-md">
                  Study Now
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-lg text-center w-full">
              No courses found. Create one to get started!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
