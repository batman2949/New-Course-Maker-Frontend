 "use client";
import { useEffect, useState } from "react";
import { ReaderShare } from "./readerShare";

export default function Sidebar({ title, topic, chapters, share, setShare }) {
  const [chaptersList, setChaptersList] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 Sync props → state whenever chapters changes
  useEffect(() => {
    if (chapters && chapters.length > 0) {
      setChaptersList(chapters);
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [chapters]);

  return (
    <nav className="sticky top-0 h-screen bg-gradient-to-b from-blue-100 via-white to-purple-200 p-6 text-black max-w-[250px] shadow-lg overflow-y-auto">
      
      <div className="text-3xl items-center font-extrabold text-center max-w-full text-purple-700 mb-4">
        {title}
      </div>
      <div className="p-2 items-center rounded-md bg-purple-800 text-center w-max text-white mb-6">
        {topic}
      </div>
      <div className="flex justify-center items-center">
      <div className="rounded-lg bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-600 w-max ring-1 ring-green-400 text-white flex items-center justify-center gap-2 font-bold p-1 mb-5 text-xl z-50 cursor-pointer hover:bg-gradient-to-bl hover:scale-110 transition-all duration-200" onClick={()=>{setShare(!share)}}><span>Share</span> <span><ReaderShare className="text-xl text-white"/></span></div>
      </div>

      <div className="space-y-2 flex flex-col items-center">
        {loading ? (
          // 🌀 Loader while waiting
          <div className="flex justify-center items-center h-32">
            <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          chaptersList.map((chapter, index) => (
            <a
              key={index}
              href={`#chapter-${index}`}
              className="block px-3 py-2 shadow-md rounded-md transition-all duration-200 hover:bg-blue-700 hover:text-white text-center max-w-[200px] break-words whitespace-normal font-bold"
            >
              📌 {chapter.chapterName}
            </a>
          ))
        )}
      </div>
    </nav>
  );
}
