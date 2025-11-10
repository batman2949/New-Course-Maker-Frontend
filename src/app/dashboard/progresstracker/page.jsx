import { UserProgress } from "./userProgressTracker";

export default function ProgressTracker() {
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center text-indigo-800 mb-10">
        Your Learning Journey
      </h1>
      <UserProgress/>

    </div>
  );
}
