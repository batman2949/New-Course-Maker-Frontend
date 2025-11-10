'use client'
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { CourseProgress } from "./courseProgressVisual";
import { useRouter } from "next/navigation";

export function UserProgress() {
  const { getToken } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clicked, setClicked] = useState([]);

  const router = useRouter();

  async function userProgress() {
    try {
      const token = await getToken();
      const response = await fetch("http://localhost:5052/user/getHistoryProgress", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      } else {
        throw new Error("Failed to fetch user progress");
      }
    } catch (err) {
      console.error("Error fetching user progress:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    userProgress();
  }, []);

  const handleToggle = (e, courseId) => {
    e.preventDefault();
    setClicked(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-[60vh] text-xl font-semibold text-gray-600">
        Fetching your progress...
      </div>
    );

  return (
    <div>

      {courses.length === 0 ? (
        <div className="text-center text-gray-700 text-lg">
          No courses visited yet. Time to explore! 🚀
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-8">
          {courses.map((course) => (
            <div
              key={course.courseId}
              className="flex flex-col justify-center w-full sm:w-[45%] lg:w-[60%] 
                         bg-amber-50 backdrop-blur-md border border-gray-200 
                         shadow-lg hover:shadow-2xl transition-all duration-300 
                         rounded-2xl hover:scale-105 p-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-center text-indigo-700 mb-1 cursor-pointer hover:underline hover:italic" onClick={()=>{router.push(`/c/${course.courseId}`)}}>{course.courseTitle}</h2>
                <p className="text-gray-700 italic text-center mb-4">{course.courseTopic}</p>

                <div className="flex flex-col gap-1 text-sm text-gray-600">
                  <p>Total Chapters: <span className="font-semibold text-gray-800">{course.totalChapters}</span></p>
                  <p>Total Headings: <span className="font-semibold text-gray-800">{course.totalHeadings}</span></p>
                </div>

                {/* Graph section */}
                <details open={clicked.includes(course.courseId)} className="bg-indigo-100 mt-4 p-2">
                  <summary
                    className="cursor-pointer font-bold text-indigo-600 hover:text-indigo-700"
                    onClick={(e) => handleToggle(e, course.courseId)}
                  >
                    📊 View Progress Graph
                  </summary>
                  {clicked.includes(course.courseId) && (
                    <div className="p-2 rounded-lg">
                      <CourseProgress key={course.courseId + "-graph"} course={course} />
                    </div>
                  )}
                </details>

                {/* Completed Chapters */}
                <details className="p-2 bg-green-100">
                  <summary className="cursor-pointer font-bold text-green-600 hover:text-green-700 underline">
                    ✅ Completed Chapters: {course.completedChapters.length}
                  </summary>
                   <div className="text-black pl-3 mt-2 space-y-1">
                    {course.completedChapters.map((chapter, index) => (
                      <div key={index}><span className="mr-1">📌</span> {chapter}</div>
                    ))}
                    </div>
                </details>

                {/* Important Chapters */}
                <details className="p-2 bg-red-100">
                  <summary className="cursor-pointer font-bold text-red-600 hover:text-red-700 underline">
                    Important Chapters: {course.importantChapters.length}
                  </summary>
                  <div className="text-black pl-3 mt-2 space-y-1">
                    {course.importantChapters.map((chapter, index) => (
                      <div key={index}><span className="mr-1 text-green-900">📌</span>{chapter}</div>
                    ))}
                    </div>
                </details>
              </div>

              <p className="text-xs text-gray-500 mt-4 border-t pt-2">
                Last Opened:{" "}
                <span className="font-medium text-gray-700">
                  {new Date(course.lastAccessed).toLocaleString()}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
