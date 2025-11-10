'use client'
import { useRouter } from "next/navigation"
import { useState } from "react"

export function NewCourse() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    router.push("/dashboard/dashboardform");
  };

  return (
    <div className="mt-9 flex justify-center">
      <div
        className="bg-purple-600 hover:shadow-lg shadow-md shadow-purple-500
                   hover:scale-105 transition duration-300 hover:bg-purple-800
                   font-semibold cursor-pointer size-max p-4 text-xl text-white
                   rounded-md flex items-center gap-3"
        onClick={handleClick}
      >

        {loading && (
          <div className="w-6 h-6 border-4 border-white border-t-transparent 
                          rounded-full animate-spin"></div>
        )}

        {loading ? "Creating..." : "Create a New AI Course"}
      </div>
    </div>
  );
}
