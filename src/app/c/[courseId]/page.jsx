"use client";
import { useEffect, useState, useRef } from "react";
import Sidebar from "./sidebar";
import { ChevronDown } from "@/app/course/chevrondown";
import { ChevronUp } from "@/app/course/chevronUp";
import { VolumeHigh } from "@/app/course/volumehigh";
import YouTubeVideo from "@/app/course/youtubeapi";
import ReactMarkdown from "react-markdown";
import { SecondNavbar } from "@/app/course/secondNavbar";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import { use } from "react";
import dynamic from "next/dynamic";
import { EmailIcon, EmailShareButton, FacebookIcon, RedditIcon, RedditShareButton, TelegramIcon, TelegramShareButton, ThreadsIcon, TwitterIcon, TwitterShareButton, WhatsappIcon, FacebookShareButton, WhatsappShareButton } from "react-share";
import { usePathname } from "next/navigation";
import { ReaderShare } from "./readerShare";
import Skeleton,{SkeletonTheme} from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { FileCopyOutlineSharp } from "./copy";
import { Tick01 } from "./tick";
import { SharpStar } from "./star";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false, // this disables server-side rendering
});

export default function CoursePage({ params }) {
  const [course, setCourse] = useState(null); // start as null
  const [loading, setLoading] = useState(true); // track loading
  const [currentQuestionSelected, setCurrentQuestionSelected] = useState([]);
  const [startResumePause, setStartResumePause] = useState(false);
  const [startChapterResumePause, setChapterStartResumePause] = useState(false);
  const [wholeCurrentChapter, setWholeCurrentChapter] = useState(null);
  const [currentChapterTopic, setCurrentChapterTopic] = useState("");
  const [markedChapters, setMarkedChapters] = useState([]);
  const [marking, setMarking] = useState("");
  const [copy, setCopy] = useState(false);
  const [share, setShare] = useState(false);
  const [copyText, setCopyText] = useState("");

  const [importantChapters, setImportantChapters] = useState([]);
  const [markingimportant, setMarkingImportant] = useState(false);

  const paramsdata = use(params);

  const { getToken } = useAuth();

  const pathName = usePathname();

  const fetchMarkedChapters = async () => {
    const token = await getToken();

    const courseId = await paramsdata.courseId;

    const response = await fetch(`http://localhost:5052/marked/list/${courseId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log("Marked Chapters:", data);
    await setMarkedChapters(data?.markedChapters);
    console.log(markedChapters);

    if (response.status !== 200) {
      toast.error("Error fetching marked chapters");
      return;
    }

  };

  const fetchImportantChapters = async () => {
    const token = await getToken();

    const courseId = await paramsdata.courseId;

    const response = await fetch(`http://localhost:5052/important/list/${courseId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log("Important Chapters:", data);
    await setImportantChapters(data?.importantContents);
    console.log(importantChapters);

    if (response.status !== 200) {
      toast.error("Error fetching important chapters");
      return;
    }

  };


  useEffect(() => {
    fetchMarkedChapters();
    fetchImportantChapters();
  }, [])

  // --- TTS states ---
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const utteranceRef = useRef(null);

  // 🟢 TTS Handlers
  const speak = (text) => {
    speechSynthesis.cancel(); // stop old
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsSpeaking(false);

    utteranceRef.current = utterance;
    speechSynthesis.speak(utterance);

    setIsSpeaking(true);
    setIsPaused(false);
  };

  const pause = () => {
    if (speechSynthesis.speaking && !speechSynthesis.paused) {
      setIsPaused(true);
      speechSynthesis.pause();
    }
  };

  const resume = () => {
    if (speechSynthesis.paused) {
      setIsPaused(false);
      speechSynthesis.resume();
    }
  };

  const cancel = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };


  async function getCourse() {
    try {
      const courseId = paramsdata.courseId;
      const response = await fetch(`http://localhost:5052/course/${courseId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      console.log(data);
      setCourse(data.course);
    } catch (err) {
      console.log(err);
      alert("Error fetching course data");
    } finally {
      setLoading(false); // stop loader always
    }
  }

  useEffect(() => {
    getCourse();
  }, []);

  if (loading) {
     return (
    <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f3f4f6">
      <div className="min-h-screen flex flex-col">

        {/* Layout with Sidebar + Content */}
        <div className="flex flex-1 bg-purple-200">
          {/* Sidebar */}
          <aside className="hidden md:flex flex-col sticky w-60 h-screen top-0 border-r bg-violet-200 p-6 space-y-6">
            {/* User Profile */}
            <div className="flex flex-col items-center gap-3">
              <Skeleton width={110} height={30} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
              <div className="flex flex-col items-center gap-2">
                <Skeleton width={100} height={16} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
                <Skeleton width={80} height={14} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
              </div>
            </div>

            {/* Sidebar Links */}
            <div className="space-y-4 ">
              <Skeleton width={140} height={18} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
              <Skeleton width={120} height={18} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
              <Skeleton width={100} height={18} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
              <Skeleton width={160} height={18} baseColor="#e5e7eb" highlightColor="#f3f4f6"/>
            </div>
          </aside>

          

          {/* Page Content */}
          <main className="flex-1 bg-gray-50">
            
        {/* Navbar */}
        <nav className="flex sticky top-0 z-50 items-center justify-end px-6 py-4 border-b bg-white">
          {/* Profile / Icon */}
          <div className="flex items-center space-x-2 bg-white">
              <Skeleton width={80} height={18} />
            <Skeleton width={80} height={18} />
            <Skeleton circle width={36} height={36} />
          </div>
        </nav>
            
            <div className="p-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="border mb-8 flex flex-col rounded-xl shadow-sm p-4 space-y-3 bg-yellow-100"
              >
                <Skeleton height={160} className="rounded-lg" />
                <Skeleton width={`90%`} height={20} />
                <Skeleton width={`90%`} height={16} />
                <Skeleton width={`90%`} height={16} />
                <div className="flex space-x-2 mt-2">
                  <Skeleton width={70} height={30} />
                  <Skeleton width={70} height={30} />
                </div>
              </div>
            ))}
            </div>
          </main>
        </div>
      </div>
    </SkeletonTheme>
  );
}

  if (!course) {
    return (
      <div className="flex items-center justify-center h-screen text-red-600 font-bold">
        ❌ Course not found. Please Create a New Course
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-start min-h-screen bg-gray-50">
        {/* Sidebar / Navbar */}
        <Sidebar
          title={course.title}
          topic={course.topic}
          chapters={course.chapters}
          share={share}
          setShare={setShare}
          className="w-1/6"
        />


        {/* Main Content */}
        <div className=" bg-white flex-1 w-5/6 border-2 border-b-orange-800">

          <SecondNavbar className="w-full" />

          {/* Share Course Modal */}
          {share && (
            <div
              className="fixed inset-0 z-40 flex items-center justify-center"
              onClick={() => setShare(false)} // click outside closes modal
            >
              {/* Modal content with transition */}
              <div
                className={`w-2/6 max-w-full h-auto shadow-2xl ring-2 bg-amber-50 ring-white rounded-3xl shadow-black p-8 flex flex-col items-center gap-6 border border-gray-200 transform transition-all duration-200 ${share ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                onClick={(e) => e.stopPropagation()} // stop closing when clicking inside
              >
                {/* Heading */}
                <div className="flex items-center gap-3">
                  <div className="text-blue-800 text-3xl font-mono font-extrabold text-center">
                    Share This Course With Your Friends!
                  </div>
                  <div className="text-green-600 text-5xl">
                    <ReaderShare />
                  </div>
                </div>

                {/* Social Buttons */}
                <div className="flex gap-4 mt-3">
                  <WhatsappShareButton url={window.location.href}>
                    <WhatsappIcon className="w-12 h-12 hover:scale-110 transition-transform duration-200 text-green-500 hover:text-green-600 cursor-pointer" />
                  </WhatsappShareButton>
                  <TwitterShareButton url={window.location.href}>
                    <TwitterIcon className="w-12 h-12 hover:scale-110 transition-transform duration-200 text-sky-500 hover:text-sky-600 cursor-pointer" />
                  </TwitterShareButton>
                  <TelegramShareButton url={window.location.href}>
                    <TelegramIcon className="w-12 h-12 hover:scale-110 transition-transform duration-200 text-cyan-500 hover:text-cyan-600 cursor-pointer" />
                  </TelegramShareButton>
                  <FacebookShareButton url={window.location.href}>
                    <FacebookIcon className="w-12 h-12 hover:scale-110 transition-transform duration-200 text-blue-700 hover:text-blue-800 cursor-pointer" />
                  </FacebookShareButton>
                </div>

                {/* URL with Copy Button */}
                <div className="flex items-center gap-2 w-full mt-4">
                  <input
                    type="text"
                    readOnly
                    value={window.location.href}
                    className="flex-1 truncate text-gray-700 border border-gray-300 rounded-l-2xl px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      toast.success("Course URL Copied!");
                      setCopy(true);
                      setTimeout(() => setCopy(false), 2000); // reset after 2s
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white px-4 py-2 rounded-r-2xl font-semibold transition-colors duration-200"
                  >
                    {copy ? "Copied!" : "Copy"}
                  </button>
                </div>

                {/* Subtitle */}
                <div className="text-gray-500 text-sm text-center mt-2">
                  Share this course link and help your friends join the learning journey! 🚀
                </div>
              </div>
            </div>
          )}




          {course.chapters?.map((chapter, index) => (
            <div className=" w-full p-1" key={index}>
              <section
                id={`chapter-${index}`}
                className="bg-white flex-1 rounded-lg shadow-md p-7"
              >
                <h1 className="font-extrabold text-4xl underline mb-3 text-center text-blue-700">
                  Chapter {index + 1}
                </h1>
                <h3 className="text-3xl text-center underline font-extrabold text-purple-700 mb-9">
                  {chapter.chapterName}
                </h3>

                <p className="rounded-md text-center bg-gradient-to-tr from-purple-500 to-blue-400 text-white text-lg p-2 mb-4">
                  {chapter.summary}
                </p>

                {/* 🔊 Play Whole Chapter */}
                <div className="flex items-center gap-8 justify-center">
                  <button
                    onClick={() => {
                      if (!startResumePause) {
                        setStartResumePause(true);
                        setWholeCurrentChapter(index);
                        speak(
                          `${chapter.chapterName}. ${chapter.summary}. ${chapter.content
                            ?.map((c) => `${c.heading}. ${c.text.join(" ")}`)
                            .join(" ")}`
                        );
                      } else {
                        setStartResumePause(false);
                        setWholeCurrentChapter(null);
                        cancel();
                      }
                    }}
                    className="bg-yellow-700 flex items-center justify-center cursor-pointer hover:bg-yellow-800 text-white font-extrabold px-4 py-2 rounded mb-6"
                  >
                    <div className="scale-125 p-2">
                      <VolumeHigh />
                    </div>
                    <div>Play Whole Chapter</div>
                  </button>

                  {startResumePause && wholeCurrentChapter == index && (
                    <div className="flex flex-row items-center justify-center gap-4 mb-6">
                      {!isPaused && (
                        <div
                          onClick={pause}
                          disabled={!isSpeaking || isPaused}
                          className="px-3 py-1 bg-yellow-700 hover:bg-yellow-800 w-max cursor-pointer text-white rounded"
                        >
                          ⏸
                        </div>
                      )}
                      {isPaused && (
                        <div
                          onClick={resume}
                          disabled={!isPaused}
                          className="px-3 py-1 bg-yellow-700 hover:bg-yellow-800 w-max cursor-pointer text-white rounded"
                        >
                          ▶
                        </div>
                      )}
                      <div
                        onClick={() => {
                          setStartResumePause(false);
                          cancel();
                        }}
                        disabled={!isSpeaking}
                        className="px-3 py-1 bg-yellow-700 hover:bg-yellow-800 cursor-pointer w-max text-white rounded"
                      >
                        ⏹ Stop
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  {/* <YouTubeVideo query={chapter.chapterName} /> */}
                </div>

                {chapter.content?.map((c, i) => (
                  <details
                    key={i}
                    open
                    className="mb-8 group border-l-4 border-yellow-500 p-2 bg-yellow-50 rounded shadow-md"
                  >
                    <summary className="text-2xl text-yellow-800 font-bold text-shadow-yellow-900 mb-1 flex items-center justify-between">
                      <span className="cursor-pointer hover:underline p-2 flex gap-4 items-center group">
                        <ChevronDown className="w-5 h-5 group-open:hidden inline hover:underline font-extrabold transition-transform duration-300" />
                        <ChevronUp className="w-5 h-5 hidden group-open:inline hover:underline font-extrabold transition-transform duration-300" />
                        {"  "}
                        {c.heading}
                        {"   "}
                        {importantChapters.includes(c.heading) && (
                          <div className="flex items-center"><SharpStar className="scale-150 text-yellow-500 group-hover:text-shadow-2xs text-shadow-amber-400 shadow-amber-300" /></div>
                        )}
                      </span>
                      {markedChapters.includes(c.heading) && (
                        <div className="flex justify-end ">
                          <button className="bg-gradient-to-br hover:bg-gradient-to-br p-1 ring-1 ring-green-600 from-emerald-600 to-emerald-800 text-white rounded-2xl font-bold ml-2 text-sm">Completed</button>
                        </div>
                      )}

                      {/* 🔊 Play Section */}
                      <div
                        onClick={() => {
                          if (!startChapterResumePause) {
                            setChapterStartResumePause(true);
                            setCurrentChapterTopic(c.heading);
                            speak(`${c.heading}. ${c.text.join(" ")}`);
                          } else {
                            setChapterStartResumePause(false);
                            setCurrentChapterTopic("");
                            cancel();
                          }
                        }}
                        className="cursor-pointer ml-4"
                      >
                        <VolumeHigh className="text-red-800 scale-125" />
                      </div>
                    </summary>

                    {/* Controls below heading */}
                    {startChapterResumePause &&
                      currentChapterTopic == c.heading && (
                        <div className="flex items-center gap-3 mt-2">
                          {!isPaused && (
                            <div
                              onClick={pause}
                              disabled={!isSpeaking || isPaused}
                              className="px-3 py-1 bg-yellow-700 hover:bg-yellow-800 cursor-pointer text-white rounded"
                            >
                              ⏸
                            </div>
                          )}
                          {isPaused && (
                            <div
                              onClick={resume}
                              disabled={!isPaused}
                              className="px-3 py-1 bg-yellow-700 hover:bg-yellow-800 cursor-pointer text-white rounded"
                            >
                              ▶
                            </div>
                          )}
                          <div
                            onClick={() => {
                              setCurrentChapterTopic("");
                              setChapterStartResumePause(false);
                              cancel();
                            }}
                            disabled={!isSpeaking}
                            className="px-3 py-1 bg-yellow-700 hover:bg-yellow-800 cursor-pointer text-white rounded"
                          >
                            ⏹ Stop
                          </div>
                        </div>
                      )}

                    {c.text.map((element, index) => (
                      <div className="text-black font-semibold mb-2 border-b-2 border-amber-100 flex" key={index}>
                        <span className="text-yellow-600 font-extrabold p-1 mr-2">✔</span>
                        <ReactMarkdown>
                          {element}
                        </ReactMarkdown>
                      </div>
                    ))}

                    {c.code && (
                      <div>
                        <div className="w-full border-2 ring-2 ring-blue-500 mb-1 relative">
                          {/* Copy Navbar */}
<div className="flex justify-between items-center bg-gradient-to-r from-purple-50 via-purple-100 to-purple-50 px-3 py-0.5 border-b border-purple-300 rounded-t-xl shadow-sm">
  {/* Language */}
  <div className="text-black text-base font-semibold">
    {c.language? c.language:""}
  </div>

  {/* Actions */}
  <div className="flex items-center gap-2">
    {/* Copy Button */}
    <button
      className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-2 rounded-md transition-all cursor-pointer duration-200 font-medium shadow-sm text-sm"
      onClick={() => {
        navigator.clipboard.writeText(c.code);
        toast.success("Copied!");
        setCopyText(c.code);
        setTimeout(() => {
          setCopyText("");
        }, 1000);
      }}
    >
      <FileCopyOutlineSharp className="w-4 h-4" />
      {copyText === c.code ? "Copied" : "Copy"}
    </button>

    {/* Tick Icon */}
    <div className={`w-5 h-5 text-green-500 transition-opacity duration-300 ${copyText === c.code ? "opacity-100" : "opacity-0"}`}>
      <Tick01 />
    </div>
  </div>
</div>

                          <MonacoEditor
                            value={c.code}
                            defaultLanguage={c.language}
                            height={`${Math.min(
                              c.code.split("\n").length * 24,
                              400
                            )}px`} // dynamic height up to max 400px
                            theme="vs-light"
                            options={{
                              readOnly: true,
                              minimap: { enabled: false },
                              wordWrap: "on",
                              fontWeight: "bold",
                              scrollBeyondLastLine: false,
                              fontSize: 14,
                              padding: { top: 20, bottom: 20 },
                              scrollbar: {
                                verticalScrollbarSize: 8,
                                vertical: "visible",
                                handleMouseWheel: true,
                              },
                            }}
                          />
                        </div>
                        
                        {c.codeExplanation && c.codeExplanation.length > 0 && (
  <details className="bg-purple-200 rounded-lg">
    <summary className="cursor-pointer text-purple-800 font-semibold px-3 py-2 rounded-t-lg">
      Show Code Explanation
    </summary>

    <div className="p-3 space-y-2">
      {c.codeExplanation.map((element, index) => (
        <div key={index} className="border-b border-purple-300 text-black">
          <ReactMarkdown>{element}</ReactMarkdown>
        </div>
      ))}
    </div>
  </details>
)}


                      </div>
                    )}
                    <div className="flex gap-4 mt-4">
                      {!markedChapters.includes(c.heading) &&
                        <div className={` ${marking===c.heading ? "pointer-events-none opacity-50" : ""} bg-gradient-to-br cursor-pointer from-emerald-600 hover:scale-110 duration-200 hover:bg-gradient-to-bl to-emerald-800 w-max p-2 font-bold text-md text-white`} onClick={
                          async () => {
                            setMarking(c.heading);
                            const token = await getToken();
                            const k = await paramsdata.courseId;

                            const response = await fetch('http://localhost:5052/marked/save', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                              },
                              body: JSON.stringify({
                                courseId: k,
                                chapterName: c.heading

                              }),
                            });

                            if (response.status === 200) {
                              // setMarkedButtonClicked(c.heading);
                              // ✅ Update UI instantly without waiting for fetchMarkedChapters
                              const k = [...markedChapters, c.heading];
                              setMarkedChapters(k);

                              toast.success("Chapter marked");
                            } else {
                              toast.error("Error marking chapter. Try again later");
                            }
                            setMarking("");
                          }
                        }>{marking===c.heading ? "Marking..." : "Mark Complete"}</div>}

                      {!importantChapters.includes(c.heading) &&
                        <div className={` ${markingimportant===c.heading ? "pointer-events-none opacity-50" : ""} bg-gradient-to-br cursor-pointer hover:scale-110 duration-200 from-red-600 text-center to-red-800 w-max hover:bg-gradient-to-bl text-md p-1 font-bold text-white`} onClick={
                          async () => {
                            setMarkingImportant(c.heading);
                            const token = await getToken();
                            const k = await paramsdata.courseId;

                            const response = await fetch('http://localhost:5052/important/save', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                              },
                              body: JSON.stringify({
                                courseId: k,
                                chapterName: c.heading

                              }),
                            });

                            if (response.status === 200) {
                              // setMarkedButtonClicked(c.heading);
                              // ✅ Update UI instantly without waiting for fetchMarkedChapters
                              const k = [...importantChapters, c.heading];
                              setImportantChapters(k);

                              toast.success("Chapter marked");
                            } else {
                              toast.error("Error marking chapter. Try again later");
                            }
                            setMarkingImportant("");
                          }
                        }>{markingimportant===c.heading ? "Please Wait..." : "Mark Important"}</div>}
                    </div>
                  </details>
                ))}

                {/* Quiz Section */}
                {chapter.quiz?.length > 0 && (
                  <details className="mt-6 p-6 border-l-4 border-purple-500 bg-gradient-to-tr from-purple-50 to-indigo-100 rounded-xl shadow-lg" open>
                    <summary className="font-extrabold text-purple-700 text-5xl mb-6 cursor-pointer">Quiz</summary>

                    {chapter.quiz.map((q, i) => (
                      <div key={i} className="mb-8">
                        <p className="text-gray-900 font-bold text-lg mb-3">
                          {i + 1}. {q.question}
                        </p>

                        <div className="flex flex-col sm:justify-between sm:flex-wrap sm:flex-row gap-4">
                          {q.options.map((opt, idx) => {
                            const isSelected = currentQuestionSelected[i] === opt;
                            const isCorrect = q.correctAnswer === opt;
                            const showResult = currentQuestionSelected[i] != null;

                            return (
                              <div
                                key={idx}
                                onClick={() => {
                                  const k = [...currentQuestionSelected];
                                  k[i] = opt;
                                  setCurrentQuestionSelected(k);
                                }}
                                className={`cursor-pointer px-4 py-3 rounded-xl font-medium transition-all w-1/3 duration-100 flex items-center justify-between
                  ${!showResult
                                    ? "bg-gradient-to-br from-purple-600 to-purple-800 hover:scale-105 hover:bg-gradient-to-tr shadow-md shadow-purple-500 text-white"
                                    : isSelected && isCorrect
                                      ? "bg-gradient-to-br from-emerald-500 to-emerald-700 hover:scale-105 hover:bg-gradient-to-tr shadow-md shadow-emerald-500 text-white"
                                      : isSelected && !isCorrect
                                        ? "bg-gradient-to-br from-red-500 to-red-700 hover:scale-105 hover:bg-gradient-to-tr shadow-md shadow-red-500 text-white"
                                        : "bg-white border-gray-300 text-gray-500 opacity-70"
                                  }`}
                              >
                                {opt}

                                {/* Tick or Cross */}
                                {showResult && isSelected && (
                                  <span
                                    className={`ml-3  text-xl font-bold transition-transform duration-500 ${isCorrect
                                        ? "text-green-300 animate-bounce"
                                        : "text-red-300 animate-pulse"
                                      }`}
                                  >
                                    {isCorrect ? "✔" : "✖"}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Correct Answer Reveal */}
                        {currentQuestionSelected[i] != null && (
                          <div
                            className={`mt-3 px-4 py-2 rounded-lg text-md shadow border transition-all duration-300 ${currentQuestionSelected[i] === q.correctAnswer
                                ? "bg-green-50 border-green-400 text-green-700"
                                : "bg-red-50 border-red-400 text-red-800"
                              }`}
                          >
                            ✅ Correct Answer: <span className="font-bold">{q.correctAnswer}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </details>
                )}

              </section>


            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
