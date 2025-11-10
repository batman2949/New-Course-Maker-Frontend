import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { NewCourse } from "./newCourseButton";
import { UserCourse } from "./userCourse";

export default function Dashboard() {
  return (
    <div className="w-full bg-gradient-to-bl from-blue-50 to-blue-100 min-h-screen" >

      {/* Main Content */}
        <div className="flex p-6 items-center shadow-sm justify-between bg-gradient-to-l from-blue-600 via-blue-500 to-blue-800 w-full  ">
          <div className="text-4xl text-white text-shadow-2xs text-shadow-black font-extrabold">WELCOME TO DASHBOARD</div>
          <div className="scale-150"><UserButton  appearance={{
    elements: {
      userButtonAvatarBox: "shadow-black shadow-sm ring-2 ring-black",
    },
  }}/></div>
        </div>

        <div className="p-2">
        <NewCourse/>

      <details open className="p-6">
        <summary className="text-2xl md:text-3xl font-bold cursor-pointer text-pink-600 mb-6">
        Your Courses
      </summary>
      <div>
        <UserCourse />
      </div>
      
      </details>   
        </div>
      
    </div>
  );
}
