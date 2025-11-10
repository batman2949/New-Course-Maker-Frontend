import UserProfile from "./profile";

export default function User(){
    return(
        <div className="bg-gradient-to-br from-indigo-50 to-blue-100 p-6 min-h-screen flex flex-col justify-center items-center">
            <div className="text-4xl font-extrabold text-center text-indigo-800 mb-10">User Profile</div>
            <UserProfile/>
        </div>
    )
}