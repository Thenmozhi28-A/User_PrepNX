import {
  Search,
  Brain,
  ChevronDown,
  ArrowLeft,
  Maximize2,
  Minimize2,
  CheckCircle,
  Layers,
  BarChart2,
  Play,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Info,
  Trophy,
  Loader2,
  HelpCircle,
  BookOpen,
  Database,
  Network,
  Cpu,
  TrendingUp,
  Target,
  Lightbulb,
  RefreshCw,
  Youtube,
  ExternalLink,
  Eye,
  Calendar,
  Volume2,
  VolumeX,
  Download,
  Copy,
  FileText,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { useGetTutorHistoryQuery, useLazyGetHistoryByIdQuery, useSearchTutorMutation, useSearchYoutubeMutation } from "../../api/tutorApi";

export default function AITutor() {
  const [aiSearchQuery, setAiSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] =
    useState("English");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [historySearchQuery, setHistorySearchQuery] = useState("");
  const [wikipediaSuggestions, setWikipediaSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const { data: historyData, isLoading: isHistoryLoading, refetch: refetchHistory } = useGetTutorHistoryQuery();
  const [getHistoryById, { isFetching: isDetailLoading }] = useLazyGetHistoryByIdQuery();
  const [searchTutor] = useSearchTutorMutation();
  const [searchYoutube] = useSearchYoutubeMutation();

  // TTS States
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceType, setVoiceType] = useState<"Female" | "Male">("Female");
  const [currentSpeechIndex, setCurrentSpeechIndex] = useState<number | null>(null);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // History Modal & Toast States
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<any>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showRawContent, setShowRawContent] = useState(false);

  // Wikipedia Autocomplete Logic
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (aiSearchQuery.length < 2) {
        setWikipediaSuggestions([]);
        return;
      }
      try {
        const response = await fetch(
          `https://en.wikipedia.org/w/api.php?action=opensearch&origin=*&format=json&search=${encodeURIComponent(
            aiSearchQuery
          )}`
        );
        const data = await response.json();
        if (data && data[1]) {
          setWikipediaSuggestions(data[1]);
        }
      } catch (error) {
        console.error("Wikipedia search failed:", error);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [aiSearchQuery]);

  // Click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  console.log('[AITutor] UI Mounting. historyData:', historyData);



  const filteredHistory = historyData?.filter((item: any) =>
    item.topic.toLowerCase().includes(historySearchQuery.toLowerCase())
  ) || [];


  const formatDateTime = (timestamp: any) => {
    const date = new Date(Number(timestamp) || timestamp);
    const dateStr = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timeStr = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).toLowerCase();
    return `${dateStr}, ${timeStr}`;
  };

  const cleanSummary = (content: string) => {
    if (!content) return "";

    // Remove complex JSON or code blocks first
    let text = filterTechnicalContent(content);

    // Normalize headers (remove hashes for the card view)
    text = text.replace(/#{1,6}\s+/g, '');

    // Return a generous slice for the scrollable card (up to 50,000 chars)
    return text.trim().substring(0, 50000);
  };
  const [showResults, setShowResults] = useState(false);
  const [searchedTopic, setSearchedTopic] = useState("");
  const [activeTab, setActiveTab] = useState("search");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Quiz Configuration States
  const [quizQuestions, setQuizQuestions] = useState(10);
  const [quizDifficulty, setQuizDifficulty] = useState("Intermediate");
  const [quizLanguage, setQuizLanguage] = useState("English");
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  // Quiz Active States
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizData, setQuizData] = useState<any[]>([]);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [isSubmittingQuiz, setIsSubmittingQuiz] = useState(false);
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // States for Dynamic Data (previously mock arrays)
  const [dynamicFlashcards, setDynamicFlashcards] = useState<any[]>([]);
  const [dynamicInfographics, setDynamicInfographics] = useState<any[]>([]);
  const [dynamicYoutubeVideos, setDynamicYoutubeVideos] = useState<any[]>([]);
  const [streamedContent, setStreamedContent] = useState("");
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleStreamedSearch = async (query: string) => {
    setIsLoading(true);
    setIsStreaming(true);
    setStreamedContent("");
    setDynamicFlashcards([]);
    setDynamicInfographics([]);
    setDynamicYoutubeVideos([]);
    setQuizData([]);
    setSearchedTopic(query);

    try {
      // 1. Fetch YouTube videos in parallel
      searchYoutube({ topic: query }).unwrap().then(response => {
        const videos = (response?.videos || response?.data?.videos || response?.result || []).map((v: any) => ({
          ...v,
          // Ensure URL is a valid watch URL even if the API provides just an ID or malformed link
          videoUrl: v.videoUrl?.includes('youtube.com') ? v.videoUrl : `https://www.youtube.com/watch?v=${v.videoId || v.id}`
        }));
        setDynamicYoutubeVideos(videos);
      }).catch(err => console.error("YouTube search error:", err));

      // 2. Start Streaming search
      const token = localStorage.getItem('token');
      const response = await fetch('https://student.api.prepnx.yaacreations.com/api/v1/tutor/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          topic: query,
          language: selectedLanguage,
          flashcard_count: 10,
          infographic_count: 10,
          level: "Mixed",
          provider: "groq",
          quiz_count: 10
        })
      });

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let accumulatedContent = "";
      let accumulatedFullRaw = "";
      let leftOver = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedFullRaw += chunk;
        const lines = (leftOver + chunk).split('\n');
        leftOver = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr);
              const text = parsed.text || "";
              accumulatedContent += text;
              setStreamedContent(accumulatedContent);
            } catch (e) { /* skip partial lines */ }
          }
        }

        // --- Robust "Fuzzy" JSON Extraction ---
        // Look for JSON blocks in the accumulated content
        // We look for anything that looks like a JSON object or array
        const jsonMatch = accumulatedContent.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
        if (jsonMatch) {
          const potentialJson = jsonMatch[0];
          try {
            // Take the last complete-looking JSON if multiple are merged
            // Or just try to parse the whole block
            const cleanJsonStr = potentialJson.replace(/```json|```/g, '').trim();
            const finalJson = JSON.parse(cleanJsonStr);
            console.log('[AITutor] Parsed content JSON:', Object.keys(finalJson));

            // Map Quiz Data
            const questions = finalJson.quiz?.questions || finalJson.questions || finalJson.quiz || (Array.isArray(finalJson) && finalJson[0]?.options ? finalJson : null);
            if (questions && Array.isArray(questions)) {
              // Normalize: convert correct_answer string to correctAnswer index
              const normalizedQuiz = questions.map((q: any) => {
                let correctIdx = q.correctAnswer;
                // If correct_answer is a string, find its index in options
                if (q.correct_answer && typeof q.correct_answer === 'string' && Array.isArray(q.options)) {
                  const idx = q.options.findIndex((opt: string) => opt === q.correct_answer);
                  correctIdx = idx >= 0 ? idx : 0;
                } else if (typeof correctIdx === 'string' && Array.isArray(q.options)) {
                  const idx = q.options.findIndex((opt: string) => opt === correctIdx);
                  correctIdx = idx >= 0 ? idx : 0;
                } else if (correctIdx === undefined && q.correct_answer !== undefined) {
                  correctIdx = q.correct_answer;
                }
                return {
                  ...q,
                  correctAnswer: typeof correctIdx === 'number' ? correctIdx : 0,
                  explanation: q.explanation || 'No explanation available.',
                };
              });
              setQuizData(normalizedQuiz);
            }

            // Map Flashcard Data
            const fcards = finalJson.flashcards?.flashcards || finalJson.flashcards || (Array.isArray(finalJson) && (finalJson[0]?.front || finalJson[0]?.question) ? finalJson : null);
            if (fcards) {
              const normalizedFlashcards = (Array.isArray(fcards) ? fcards : (fcards.flashcards || [])).map((f: any) => ({
                front: f.front || f.question || "No question",
                back: f.back || f.answer || "No answer"
              }));
              setDynamicFlashcards(normalizedFlashcards);
            }

            // Map Infographic Data
            const infos = finalJson.infographic?.infographic || finalJson.infographic?.cards || finalJson.infographic || (Array.isArray(finalJson) && finalJson[0]?.answer ? finalJson : null);
            if (infos && Array.isArray(infos)) setDynamicInfographics(infos);
          } catch (e) {
            // Partial JSON or not valid yet, keep accumulating
          }
        }
      }

      setShowResults(true);
      // Small delay to allow backend to persist the full stream content before refetching
      setTimeout(() => {
        refetchHistory();
      }, 1000);
    } catch (error) {
      console.error('Streaming search failed:', error);
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const handleDownloadPDF = (topic: string, content: string) => {
    setToastMsg(`Preparing "${topic}" for download...`);

    // Create actual file download
    const element = document.createElement("a");
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${topic}_Study_Material.doc`;
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();

    setTimeout(() => {
      setToastMsg(`Downloaded "${topic}" study material!`);
      setTimeout(() => setToastMsg(null), 2500);
    }, 1000);
  };


  const handleSearch = async () => {
    if (!aiSearchQuery.trim()) return;
    setShowSuggestions(false);
    await handleStreamedSearch(aiSearchQuery);
  };

  const handleBackToSearch = () => {
    if (isFullScreen) {
      setIsExiting(true);
      setTimeout(() => {
        setIsFullScreen(false);
        setIsExiting(false);
        setShowResults(false);
        setActiveTab("search");
      }, 300);
    } else {
      setShowResults(false);
      setActiveTab("search");
    }
  };

  const toggleFullScreen = () => {
    if (isFullScreen) {
      setIsExiting(true);
      setTimeout(() => {
        setIsFullScreen(false);
        setIsExiting(false);
      }, 300);
    } else {
      setIsFullScreen(true);
    }
  };

  const handleGenerateQuiz = () => {
    if (quizData && quizData.length > 0) {
      setIsGeneratingQuiz(true);
      setTimeout(() => {
        setShowQuiz(true);
        setIsGeneratingQuiz(false);
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowAnswer(false);
        setUserAnswers(new Array(quizData.length).fill(null));
      }, 1000);
    } else {
      // If quiz data is not yet available, we could trigger a specific generation 
      // or just inform the user to wait for the stream to complete.
      alert("AI is still generating the quiz for this topic. Please wait a moment.");
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      // Save current answer
      const newAnswers = [...userAnswers];
      newAnswers[currentQuestion] = selectedAnswer;
      setUserAnswers(newAnswers);

      const nextIdx = currentQuestion + 1;
      setCurrentQuestion(nextIdx);
      const nextAnswer = newAnswers[nextIdx] ?? null;
      setSelectedAnswer(nextAnswer);
      // Show answer panel if user already answered this question before
      setShowAnswer(nextAnswer !== null);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      // Save current answer
      const newAnswers = [...userAnswers];
      newAnswers[currentQuestion] = selectedAnswer;
      setUserAnswers(newAnswers);

      const prevIdx = currentQuestion - 1;
      setCurrentQuestion(prevIdx);
      const prevAnswer = newAnswers[prevIdx] ?? null;
      setSelectedAnswer(prevAnswer);
      // Show answer panel if user already answered this question before
      setShowAnswer(prevAnswer !== null);
    }
  };

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleSubmitQuiz = () => {
    setIsSubmittingQuiz(true);

    // Save current answer
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = selectedAnswer;

    // Calculate score
    let correct = 0;
    newAnswers.forEach((answer, index) => {
      if (answer === quizData[index].correctAnswer) {
        correct++;
      }
    });

    // Simulate submission delay
    setTimeout(() => {
      setQuizScore(correct);
      setIsSubmittingQuiz(false);
      setShowSuccessScreen(true);
    }, 1500);
  };

  const handleTryAnotherQuiz = () => {
    setShowSuccessScreen(false);
    setShowQuiz(true);
    // Keep quizData so user can retake the same quiz
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setUserAnswers(new Array(quizData.length).fill(null));
    setQuizScore(0);
  };

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C";
    return "D";
  };


  const languages = [
    "English",
    "Hindi",
    "Tamil",
    "Telugu",
    "Kannada",
    "Malayalam",
  ];

  // Helper to calculate word count dynamically
  const getWordCount = (text: string) => {
    return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  };

  // Speech Handlers
  const handleStopSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setCurrentSpeechIndex(null);
  }, []);

  const handleStartSpeech = useCallback((content: string) => {
    if ("speechSynthesis" in window) {
      handleStopSpeech();

      const filteredText = filterTechnicalContent(content);
      const lines = filteredText.split('\n').filter(l => l.trim() !== "");

      if (lines.length === 0) return;

      setIsSpeaking(true);
      let index = 0;

      const speakLine = (idx: number) => {
        if (idx >= lines.length) {
          setIsSpeaking(false);
          setCurrentSpeechIndex(null);
          return;
        }

        setCurrentSpeechIndex(idx);
        const utterance = new SpeechSynthesisUtterance(lines[idx]);

        // Voice Selection
        const voices = window.speechSynthesis.getVoices();
        if (voiceType === "Female") {
          utterance.voice = voices.find(v => v.name.includes("Female") || v.name.includes("Google US English") || v.name.includes("Samantha")) || null;
        } else {
          utterance.voice = voices.find(v => v.name.includes("Male") || v.name.includes("Google UK English Male") || v.name.includes("Daniel")) || null;
        }

        utterance.rate = 1.0;
        utterance.pitch = 1.0;

        utterance.onend = () => {
          speakLine(idx + 1);
        };

        utterance.onerror = () => {
          setIsSpeaking(false);
          setCurrentSpeechIndex(null);
        };

        speechUtteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      };

      speakLine(0);
    }
  }, [voiceType, handleStopSpeech]);

  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  // Helper to remove technical JSON blocks from display text
  const filterTechnicalContent = (text: string, forceShowAll = false) => {
    if (!text || forceShowAll) return text || "";

    // We only want to strip terminal JSON blocks.
    // Search for the LAST occurrence of a strictly formatted JSON start marker at the end of the text.
    
    // Check for terminal JSON patterns specifically at the very end (last 20% of content)
    const terminalJsonPatterns = [
      /\n\s*```json\s*\n\s*\{\s*"quiz"/,
      /\n\s*```json\s*\n\s*\{\s*"questions"/,
      /\n\s*```json\s*\n\s*\{\s*"flashcards"/,
      /\n\s*\{\s*"quiz"/,
      /\n\s*\{\s*"questions"/,
      /\n\s*\{\s*"flashcards"/
    ];

    let earliestTechnicalIndex = -1;

    for (const pattern of terminalJsonPatterns) {
      const match = text.match(pattern);
      if (match && match.index !== undefined) {
        // ONLY strip if it starts in the final 20% of the text to avoid cutting valid educational headers
        if (match.index > text.length * 0.8) {
          if (earliestTechnicalIndex === -1 || match.index < earliestTechnicalIndex) {
            earliestTechnicalIndex = match.index;
          }
        }
      }
    }

    if (earliestTechnicalIndex !== -1) {
      return text.substring(0, earliestTechnicalIndex).trim();
    }

    return text.trim();
  };

  // Lightweight Markdown to JSX Renderer
  const renderMarkdown = (content: string, forceShowAll = false) => {
    if (!content) return null;

    const filtered = filterTechnicalContent(content, forceShowAll);
    const lines = filtered.split('\n');
    let speechLineCount = 0;

    return lines.map((line, index) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return null;

      const currentIdx = speechLineCount++;
      const isHighlighted = isSpeaking && currentSpeechIndex === currentIdx;

      // Formatting helper for bold
      const formatText = (text: string) => {
        // Handle bolding (**bold** or *bold*)
        const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
        return parts.map((part, i) => {
          if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('*') && part.endsWith('*'))) {
            const cleanPart = part.replace(/\*\*|\*/g, '');
            return <strong key={i} className="font-bold text-[#1F2937]">{cleanPart}</strong>;
          }
          return part;
        });
      };

      // Numbered List headers (e.g., 1. Introduction)
      if (/^\d+\.\s+/.test(trimmedLine)) {
        return (
          <h3 key={index} className={`text-xl font-bold text-[#1F2937] mt-8 mb-4 transition-colors duration-300 ${isHighlighted ? "bg-yellow-200 px-1 rounded" : ""}`}>
            {formatText(trimmedLine)}
          </h3>
        );
      }

      // Headers
      if (line.startsWith('# ')) {
        return (
          <h2 key={index} className={`text-2xl font-bold text-[#1F2937] mt-10 mb-6 transition-colors duration-300 ${isHighlighted ? "bg-yellow-200 px-1 rounded" : ""}`}>
            {formatText(line.replace('# ', '').trim())}
          </h2>
        );
      }

      if (line.startsWith('## ')) {
        return (
          <h3 key={index} className={`text-xl font-bold text-[#1F2937] mt-8 mb-4 transition-colors duration-300 ${isHighlighted ? "bg-yellow-200 px-1 rounded" : ""}`}>
            {formatText(line.replace('## ', '').trim())}
          </h3>
        );
      }

      if (line.startsWith('### ')) {
        return (
          <h4 key={index} className={`text-lg font-semibold text-[#1F2937] mt-6 mb-3 transition-colors duration-300 ${isHighlighted ? "bg-yellow-200 px-1 rounded" : ""}`}>
            {formatText(line.replace('### ', '').trim())}
          </h4>
        );
      }

      // Bullet points (* or + or -)
      if (line.trim().startsWith('* ') || line.trim().startsWith('+ ') || line.trim().startsWith('- ')) {
        const cleanContent = line.trim().replace(/^[*+-]\s+/, '');
        return (
          <div key={index} className={`flex items-start gap-3 mb-2 pl-4 transition-colors duration-300 ${isHighlighted ? "bg-yellow-200 rounded px-1" : ""}`}>
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2463EB] flex-shrink-0"></span>
            <p className="text-base text-[#4B5563] leading-relaxed">
              {formatText(cleanContent)}
            </p>
          </div>
        );
      }

      // Regular paragraphs
      return (
        <p key={index} className={`text-base text-[#4B5563] leading-relaxed mb-6 font-medium transition-all duration-300 ${isHighlighted ? "bg-yellow-200 px-2 rounded-md" : ""}`}>
          {formatText(line)}
        </p>
      );
    });
  };

  // Render fullscreen content
  const renderContent = () => (
    <div className="h-full flex flex-col">
      {/* Header Section - Compact in Fullscreen */}
      <div className="bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border-b border-[#E5E7EB] px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Topic Info */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2463EB] flex items-center justify-center shadow-inner">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-[#1F2937] tracking-tight line-clamp-1">{searchedTopic}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-0.5 rounded-md bg-[#EEF2FF] text-[10px] font-bold text-[#2463EB] tracking-wider uppercase">
                  {selectedLanguage}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#F0FDF4] text-[10px] font-bold text-[#16A34A] tracking-wider uppercase">
                  Level 2
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 ml-6">
            <button
              title="Back to Search"
              onClick={handleBackToSearch}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:text-[#2463EB] hover:border-[#2463EB] hover:bg-[#EEF2FF] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Search
            </button>
            <button
              title="Exit Fullscreen View"
              onClick={toggleFullScreen}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:text-[#2463EB] hover:border-[#2463EB] hover:bg-[#EEF2FF] transition-all"
            >
              <Minimize2 className="w-4 h-4" />
              Exit View
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
        <div className="bg-white border-b border-[#E5E7EB] px-8 py-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {[
                {
                  id: "search",
                  label: "Search",
                  icon: Brain,
                },
                {
                  id: "quiz",
                  label: "Quiz",
                  icon: CheckCircle,
                },
                {
                  id: "infographic",
                  label: "Visual Infographics",
                  icon: BarChart2,
                },
                {
                  id: "youtube",
                  label: "YouTube",
                  icon: Play,
                },
                {
                  id: "flashcards",
                  label: "Flash Cards",
                  icon: Layers,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    title={tab.label}
                    onClick={() => {
                      setActiveTab(tab.id);
                      // Standardize scroll behavior on tab change
                      const scrollContainer = document.querySelector('.overflow-y-auto');
                      if (scrollContainer) scrollContainer.scrollTop = 0;
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 ${isActive
                      ? "bg-[#2463EB] text-white shadow-lg shadow-blue-500/25 ring-2 ring-white/20"
                      : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#1F2937]"
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Word Count Badge */}
            <div className="px-4 py-2 rounded-full bg-[#EEF2FF] border border-[#2463EB]/20 text-sm font-medium text-[#2463EB]">
              📊 Word Count: {streamedContent ? streamedContent.split(/\s+/).filter(Boolean).length.toLocaleString() : "0"} words
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 overflow-hidden bg-gradient-to-br from-white via-[#F9FAFB] to-[#F0F9FA]">
          {activeTab === "search" && (
            <div className="h-full overflow-y-auto scrollbar-hide p-8 animate-in fade-in duration-300">
              {/* AI Generated Content - Full Width */}
              <div className="w-full">
                <div className="bg-white rounded-2xl border border-[#E5E7EB] space-y-6 p-12 min-h-full">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-semibold text-[#1F2937]">
                      Understanding {searchedTopic}
                    </h3>
                    {isStreaming && (
                      <div className="flex items-center gap-2 text-[#2463EB] text-sm font-medium">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        AI is generating content...
                      </div>
                    )}
                  </div>

                  <div className="prose prose-blue max-w-none text-[#374151] leading-relaxed text-lg whitespace-pre-wrap font-sans">
                    {streamedContent ? renderMarkdown(filterTechnicalContent(streamedContent)) : (isStreaming ? "Generating content..." : "Search for a topic to see AI-generated learning content.")}
                  </div>

                  {!isStreaming && streamedContent && (
                    <div className="mt-10 p-8 bg-[#F0F9FA] rounded-xl border border-[#39838E]/20">
                      <h5 className="text-lg font-semibold text-[#39838E] mb-4">
                        📚 Learning Summary:
                      </h5>
                      <p className="text-[#374151]">
                        Deep dive completed for <strong>{searchedTopic}</strong>. Check the other tabs for Quizzes, Flashcards, and Infographics.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quiz Tab */}
          {activeTab === "quiz" && !showQuiz && (
            <div className="h-full flex items-center justify-center p-12 animate-in fade-in duration-300">
              <div className="w-full max-w-2xl">
                {/* Quiz Icon */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    {/* Animated glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>

                {/* Title and Description */}
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-semibold text-[#1F2937] mb-3">
                    Generate Smart Quiz
                  </h2>
                  <p className="text-base text-[#6B7280]">
                    Test your understanding with AI-generated questions tailored to your learning
                  </p>
                </div>

                {/* Topic Badge */}
                <div className="flex justify-center mb-8">
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20">
                    <Brain className="w-4 h-4 text-[#2463EB]" />
                    <span className="text-sm font-medium text-[#2463EB]">
                      Topic: {searchedTopic}
                    </span>
                  </div>
                </div>

                {/* Configuration Card */}
                <div className="bg-gradient-to-br from-[#F9FAFB] to-[#EEF2FF] rounded-xl border border-[#E5E7EB] p-6 mb-6">
                  {/* Single Row Configuration */}
                  <div className="grid grid-cols-3 gap-4">
                    {/* Number of Questions */}
                    <div>
                      <label className="block text-xs font-medium text-[#6B7280] mb-2">
                        Questions
                      </label>
                      <div className="relative">
                        <select
                          title="Number of Questions"
                          value={quizQuestions}
                          onChange={(e) => setQuizQuestions(Number(e.target.value))}
                          className="w-full appearance-none px-3 py-2.5 rounded-lg bg-white border border-[#E5E7EB] text-sm text-[#1F2937] font-medium focus:outline-none focus:border-[#2463EB] focus:ring-1 focus:ring-[#2463EB]/30 transition-all cursor-pointer"
                        >
                          <option value={5}>5</option>
                          <option value={10}>10</option>
                          <option value={15}>15</option>
                        </select>
                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                      </div>
                    </div>

                    {/* Difficulty Level */}
                    <div>
                      <label className="block text-xs font-medium text-[#6B7280] mb-2">
                        Difficulty
                      </label>
                      <div className="relative">
                        <select
                          title="Difficulty Level"
                          value={quizDifficulty}
                          onChange={(e) => setQuizDifficulty(e.target.value)}
                          className="w-full appearance-none px-3 py-2.5 rounded-lg bg-white border border-[#E5E7EB] text-sm text-[#1F2937] font-medium focus:outline-none focus:border-[#2463EB] focus:ring-1 focus:ring-[#2463EB]/30 transition-all cursor-pointer"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                      </div>
                    </div>

                    {/* Language */}
                    <div>
                      <label className="block text-xs font-medium text-[#6B7280] mb-2">
                        Language
                      </label>
                      <div className="relative">
                        <select
                          title="Quiz Language"
                          value={quizLanguage}
                          onChange={(e) => setQuizLanguage(e.target.value)}
                          className="w-full appearance-none px-3 py-2.5 rounded-lg bg-white border border-[#E5E7EB] text-sm text-[#1F2937] font-medium focus:outline-none focus:border-[#2463EB] focus:ring-1 focus:ring-[#2463EB]/30 transition-all cursor-pointer"
                        >
                          {languages.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Generate Button */}
                <button
                  title="Generate Quiz"
                  onClick={handleGenerateQuiz}
                  disabled={isGeneratingQuiz}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isGeneratingQuiz ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="flex gap-1">
                        <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0ms]"></span>
                        <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:150ms]"></span>
                        <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:300ms]"></span>
                      </span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Generate Quiz
                    </span>
                  )}
                </button>

                {/* Info Text */}
                <p className="text-center text-xs text-[#9CA3AF] mt-4">
                  AI will generate questions based on your selected preferences
                </p>
              </div>
            </div>
          )}

          {/* Quiz Interface */}
          {activeTab === "quiz" && showQuiz && quizData.length > 0 && !showSuccessScreen && (
            <div className="h-full flex flex-col animate-in fade-in duration-300">
              {/* Quiz Content - 8/4 Grid */}
              <div className="flex-1 overflow-hidden">
                <div className="h-full grid grid-cols-12 gap-6 p-8">
                  {/* Left Section - Question & Options (8 columns) */}
                  <div className="col-span-8 flex flex-col">
                    <div className="flex-1 overflow-y-auto pr-4 space-y-6">
                      {/* Quiz Header - Moved Inside */}
                      <div className="flex items-center justify-between mb-6">
                        {/* Left Side */}
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-[#2463EB]" />
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-[#1F2937]">
                              {searchedTopic}
                            </h3>
                            <p className="text-xs text-[#6B7280]">
                              Question {currentQuestion + 1} of {quizData.length}
                            </p>
                          </div>
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center gap-3">
                          <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20">
                            <span className="text-xs font-medium text-[#2463EB]">
                              {quizDifficulty}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Question */}
                      <div>
                        <h2 className="text-2xl font-semibold text-[#1F2937] leading-relaxed">
                          {quizData[currentQuestion].question}
                        </h2>
                      </div>

                      {/* Options */}
                      <div className="space-y-4">
                        {quizData[currentQuestion].options.map((option: string, index: number) => {
                          const isSelected = selectedAnswer === index;
                          const isCorrect = index === quizData[currentQuestion].correctAnswer;
                          const showCorrectStyle = showAnswer && isCorrect;
                          const showWrongStyle = showAnswer && isSelected && !isCorrect;

                          return (
                            <button
                              key={index}
                              title={`Option ${index + 1}: ${option}`}
                              onClick={() => {
                                if (!showAnswer) {
                                  setSelectedAnswer(index);
                                  const newAnswers = [...userAnswers];
                                  newAnswers[currentQuestion] = index;
                                  setUserAnswers(newAnswers);
                                  // Immediately reveal answer panel when an option is clicked
                                  setShowAnswer(true);
                                }
                              }}
                              disabled={showAnswer}
                              className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${showCorrectStyle
                                ? "border-green-500 bg-green-50"
                                : showWrongStyle
                                  ? "border-red-500 bg-red-50"
                                  : isSelected
                                    ? "border-[#2463EB] bg-[#EEF2FF]"
                                    : "border-[#E5E7EB] bg-white hover:border-[#2463EB]/50 hover:bg-[#F9FAFB]"
                                } ${showAnswer ? "cursor-not-allowed" : "cursor-pointer"}`}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all ${showCorrectStyle
                                  ? "border-green-500 bg-green-500"
                                  : showWrongStyle
                                    ? "border-red-500 bg-red-500"
                                    : isSelected
                                      ? "border-[#2463EB] bg-[#2463EB]"
                                      : "border-[#D1D5DB]"
                                  }`}>
                                  {showCorrectStyle && <Check className="w-4 h-4 text-white" />}
                                  {showWrongStyle && <X className="w-4 h-4 text-white" />}
                                  {!showAnswer && isSelected && (
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                  )}
                                </div>
                                <span className="flex-1 text-base font-normal text-[#374151]">
                                  {option}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between gap-4 pt-6 border-t border-[#E5E7EB] mt-6">
                      <button
                        title="Go to previous question"
                        onClick={handlePreviousQuestion}
                        disabled={currentQuestion === 0}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E5E7EB] bg-white text-[#374151] font-medium text-sm hover:bg-[#F9FAFB] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </button>

                      <div className="flex gap-3">
                        {currentQuestion < quizData.length - 1 && (
                          <button
                            title="Go to next question"
                            onClick={handleNextQuestion}
                            disabled={!showAnswer}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-sm hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            Next
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}

                        {currentQuestion === quizData.length - 1 && (
                          <button
                            title="Finish quiz and submit answers"
                            onClick={handleSubmitQuiz}
                            disabled={isSubmittingQuiz || !showAnswer}
                            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold text-sm hover:shadow-lg hover:shadow-green-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmittingQuiz ? (
                              <span className="flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Submitting...
                              </span>
                            ) : (
                              "Submit Quiz"
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Answer Feedback (4 columns) */}
                  <div className="col-span-4">
                    <div className="h-full flex items-center justify-center">
                      {!showAnswer ? (
                        <div className="w-full h-full bg-gradient-to-br from-[#F9FAFB] to-[#F0F9FA] rounded-xl border border-[#E5E7EB] flex flex-col items-center justify-center p-8 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="w-16 h-16 rounded-full bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
                              <Info className="w-8 h-8 text-[#9CA3AF]" />
                            </div>
                          </div>
                          <h4 className="text-base font-semibold text-[#374151] mb-2">
                            Select Your Answer
                          </h4>
                          <p className="text-sm text-[#6B7280]">
                            Choose an option and click "Show Answer" to see if you're correct
                          </p>
                        </div>
                      ) : (
                        <div className={`w-full h-full rounded-xl border p-6 flex flex-col items-center justify-center ${selectedAnswer === quizData[currentQuestion].correctAnswer
                          ? "border-green-500 bg-green-50"
                          : "border-red-500 bg-red-50"
                          }`}>
                          {/* Result Icon */}
                          <div className="flex justify-center mb-4">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${selectedAnswer === quizData[currentQuestion].correctAnswer
                              ? "bg-green-500"
                              : "bg-red-500"
                              }`}>
                              {selectedAnswer === quizData[currentQuestion].correctAnswer ? (
                                <Check className="w-8 h-8 text-white" />
                              ) : (
                                <X className="w-8 h-8 text-white" />
                              )}
                            </div>
                          </div>

                          {/* Result Text */}
                          <h4 className={`text-xl font-bold text-center mb-4 ${selectedAnswer === quizData[currentQuestion].correctAnswer
                            ? "text-green-700"
                            : "text-red-700"
                            }`}>
                            {selectedAnswer === quizData[currentQuestion].correctAnswer
                              ? "Correct!"
                              : "Incorrect"}
                          </h4>

                          {/* Correct Answer */}
                          {selectedAnswer !== quizData[currentQuestion].correctAnswer && (
                            <div className="mb-4 p-3 bg-white rounded-lg border border-green-200 w-full">
                              <p className="text-xs font-semibold text-green-700 mb-1">
                                Correct Answer:
                              </p>
                              <p className="text-sm text-[#374151]">
                                {quizData[currentQuestion].options[quizData[currentQuestion].correctAnswer]}
                              </p>
                            </div>
                          )}

                          {/* Explanation */}
                          <div className="bg-white rounded-lg p-4 border border-gray-200 w-full">
                            <p className="text-xs font-semibold text-[#6B7280] mb-2">
                              Explanation:
                            </p>
                            <p className="text-sm text-[#374151] leading-relaxed">
                              {quizData[currentQuestion].explanation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quiz Success Screen */}
          {activeTab === "quiz" && showSuccessScreen && (
            <div className="h-full flex items-center justify-center p-12 animate-in fade-in duration-500">
              <div className="max-w-4xl w-full bg-white rounded-2xl border border-[#E5E7EB] p-8">
                {/* Horizontal Layout */}
                <div className="grid grid-cols-2 gap-8">
                  {/* Left Side - Icon, Title, Subtext */}
                  <div className="flex flex-col justify-center items-center text-center">
                    {/* Trophy Icon */}
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center mb-4">
                      <Trophy className="w-9 h-9 text-white" />
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl font-bold text-[#1F2937] mb-2">
                      Quiz Completed! 🎉
                    </h2>

                    {/* Subtext */}
                    <p className="text-base text-[#6B7280]">
                      Great job! You've successfully completed the quiz.
                    </p>
                  </div>

                  {/* Right Side - Quiz Summary & Buttons */}
                  <div className="flex flex-col gap-4">
                    {/* Quiz Summary */}
                    <div className="bg-gradient-to-br from-[#F9FAFB] to-[#EEF2FF] rounded-xl border border-[#E5E7EB] p-6 space-y-3">
                      {/* Topic */}
                      <div className="flex items-center justify-between py-2 border-b border-[#E5E7EB]">
                        <span className="text-sm font-medium text-[#6B7280]">Topic</span>
                        <span className="text-base font-semibold text-[#1F2937]">{searchedTopic}</span>
                      </div>

                      {/* Difficulty */}
                      <div className="flex items-center justify-between py-2 border-b border-[#E5E7EB]">
                        <span className="text-sm font-medium text-[#6B7280]">Difficulty Level</span>
                        <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20 text-sm font-medium text-[#2463EB]">
                          {quizDifficulty}
                        </span>
                      </div>

                      {/* Correct Answers */}
                      <div className="flex items-center justify-between py-2 border-b border-[#E5E7EB]">
                        <span className="text-sm font-medium text-[#6B7280]">Correct Answers</span>
                        <span className="text-base font-semibold text-green-600">
                          {quizScore} / {quizData.length}
                        </span>
                      </div>

                      {/* Score & Grade */}
                      <div className="flex items-center justify-between py-2">
                        <span className="text-sm font-medium text-[#6B7280]">Score & Grade</span>
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold text-[#2463EB]">
                            {Math.round((quizScore / quizData.length) * 100)}%
                          </span>
                          <span className="px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/30 text-lg font-bold text-[#2463EB]">
                            {getGrade(Math.round((quizScore / quizData.length) * 100))}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3">
                      <button
                        onClick={handleTryAnotherQuiz}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                      >
                        Try Another Quiz
                      </button>
                      <button
                        onClick={() => {
                          setShowSuccessScreen(false);
                          setCurrentQuestion(0);
                          setShowAnswer(true);
                        }}
                        className="w-full py-3 rounded-xl border border-[#2463EB] text-[#2463EB] font-semibold text-base hover:bg-[#EEF2FF] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                      >
                        Preview Answer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Infographic Tab */}
          {activeTab === "infographic" && (
            <div className="h-full flex flex-col p-8 animate-in fade-in duration-300 overflow-y-auto">
              {/* Top Section */}
              <div className="flex items-center justify-between mb-8">
                {/* Left Side */}
                <div className="flex items-center gap-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-[#1F2937] mb-2">
                      Visual Infographic
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#F0F9FA] to-[#E8F4F6] border border-[#39838E]/20">
                        <Brain className="w-4 h-4 text-[#39838E]" />
                        <span className="text-sm font-medium text-[#39838E]">
                          {searchedTopic}
                        </span>
                      </div>
                      <div className="px-3 py-1.5 rounded-full bg-[#F3F4F6] text-sm font-medium text-[#6B7280]">
                        {dynamicInfographics.length} cards

                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Regenerate */}
                <button
                  title="Regenerate Content"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] hover:border-[#39838E] transition-all group"
                >
                  <RefreshCw className="w-4 h-4 text-[#6B7280] group-hover:text-[#39838E] group-hover:rotate-180 transition-all duration-500" />
                  <span className="text-sm font-medium text-[#6B7280] group-hover:text-[#39838E]">
                    Regenerate
                  </span>
                </button>
              </div>

              {/* Infographic Cards Grid - 2 rows x 4 columns */}
              <div className="grid grid-cols-4 gap-6">
                {dynamicInfographics.length > 0 ? dynamicInfographics.map((card, index) => {
                  const IconComponent = card.icon || BarChart2;

                  // Color set for premium look in Full View
                  const colorSet = [
                    { bg: '#EFF6FF', border: 'border-[#DBEAFE]', icon: 'text-[#2563EB]', iconBg: 'bg-[#DBEAFE]' }, // Blue
                    { bg: '#FFF7ED', border: 'border-[#FFEDD5]', icon: 'text-[#EA580C]', iconBg: 'bg-[#FFEDD5]' }, // Orange
                    { bg: '#F5F3FF', border: 'border-[#EDE9FE]', icon: 'text-[#7C3AED]', iconBg: 'bg-[#EDE9FE]' }, // Purple
                    { bg: '#F0FDF4', border: 'border-[#DCFCE7]', icon: 'text-[#16A34A]', iconBg: 'bg-[#DCFCE7]' }, // Green
                    { bg: '#FEF2F2', border: 'border-[#FEE2E2]', icon: 'text-[#DC2626]', iconBg: 'bg-[#FEE2E2]' }, // Red
                    { bg: '#FDF2F8', border: 'border-[#FCE7F3]', icon: 'text-[#DB2777]', iconBg: 'bg-[#FCE7F3]' }, // Pink
                  ];
                  const style = colorSet[index % colorSet.length];

                  return (
                    <div
                      key={index}
                      onClick={() => setSelectedCard(card)}
                      style={{ backgroundColor: style.bg }}
                      className={`rounded-2xl p-5 border ${style.border} hover:border-[#39838E]/30 hover:scale-[1.02] transition-all duration-300 cursor-pointer group`}
                    >
                      {/* Icon at top left */}
                      <div className="mb-4">
                        <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <IconComponent className="w-5 h-5 text-[#39838E]" />
                        </div>
                      </div>

                      {/* Question Title */}
                      <h4 className="text-base font-bold text-[#1F2937] mb-3 leading-tight group-hover:text-[#2463EB] transition-colors">
                        {card.question || card.title}
                      </h4>

                      {/* Short Answer */}
                      <p className="text-sm text-[#4B5563] leading-relaxed mb-4 line-clamp-3">
                        {card.answer || card.description}
                      </p>

                      {/* Bottom Section - Badge and View Icon */}
                      <div className="flex items-center justify-between pt-3 border-t border-[#1F2937]/10">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${card.difficulty === "Beginner"
                          ? "bg-[#D1FAE5] text-[#065F46]"
                          : card.difficulty === "Intermediate"
                            ? "bg-[#FEF3C7] text-[#92400E]"
                            : "bg-[#FEE2E2] text-[#991B1B]"
                          }`}>
                          {card.difficulty}
                        </span>
                        <button
                          title="View details"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCard(card);
                          }}
                          className="w-8 h-8 rounded-lg bg-white/70 hover:bg-white flex items-center justify-center group-hover:scale-110 transition-all"
                        >
                          <Eye className="w-4 h-4 text-[#39838E]" />
                        </button>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="col-span-4 flex flex-col items-center justify-center p-20 bg-white rounded-3xl border border-dashed border-[#E5E7EB]">
                    <Loader2 className={`w-12 h-12 text-[#39838E] mb-4 ${isStreaming ? 'animate-spin' : ''}`} />
                    <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                      {isStreaming ? "Generating Visual Infographics..." : "No Infographics Available"}
                    </h3>
                    <p className="text-[#6B7280] text-center max-w-md">
                      {isStreaming
                        ? "Our AI is currently creating visual data cards for your topic. This usually takes a few seconds after the main content starts."
                        : "Search for a topic to generate visual infographics."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Flash Cards Tab - Fullscreen */}
          {activeTab === "flashcards" && (
            <div className="h-full flex animate-in fade-in duration-300">
              {/* Left Section - 3/12 Grid */}
              <div className="w-3/12 border-r border-[#E5E7EB] bg-[#FAFBFC] p-6 flex flex-col">
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-[#1F2937] mb-2">
                    {searchedTopic}
                  </h3>

                  {/* Progress Bar */}
                  <div className="mb-4 p-4 bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] rounded-xl border border-[#2463EB]/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-[#2463EB]">Progress</span>
                      <span className="text-xs font-semibold text-[#1F2937]">
                        {currentCardIndex + 1} / {dynamicFlashcards.length || 0}
                      </span>
                    </div>
                    <div className="relative h-2 bg-white/60 rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${dynamicFlashcards.length > 0 ? ((currentCardIndex + 1) / dynamicFlashcards.length) * 100 : 0}%` } as React.CSSProperties}
                      ></div>
                    </div>
                    <div className="mt-2 text-center">
                      <span className="text-[10px] font-medium text-[#6B7280]">
                        {dynamicFlashcards.length > 0 ? Math.round(((currentCardIndex + 1) / dynamicFlashcards.length) * 100) : 0}% Complete
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#6B7280]">
                    {dynamicFlashcards.length} AI-Generated Study Cards
                  </p>
                </div>

                {/* Card Indicators */}
                <div className="flex-1 bg-white rounded-xl border border-[#E5E7EB] p-5 flex flex-col">
                  <div className="flex-1 overflow-y-auto scrollbar-hide">
                    {/* Dots Grid */}
                    <div className="space-y-3">
                      {dynamicFlashcards.length > 0 ? Array.from({ length: Math.ceil(dynamicFlashcards.length / 6) }).map((_, rowIndex) => (
                        <div key={rowIndex}>
                          <div className="grid grid-cols-6 gap-2">
                            {dynamicFlashcards.slice(rowIndex * 6, (rowIndex + 1) * 6).map((_, cardIndex) => {
                              const absoluteIndex = rowIndex * 6 + cardIndex;
                              const isActive = absoluteIndex === currentCardIndex;
                              const isPast = absoluteIndex < currentCardIndex;
                              return (
                                <button
                                  key={absoluteIndex}
                                  onClick={() => {
                                    setCurrentCardIndex(absoluteIndex);
                                    setIsFlipped(false);
                                  }}
                                  className={`w-7 h-7 rounded-full transition-all flex items-center justify-center text-xs font-medium ${isActive
                                    ? "bg-gradient-to-br from-[#2463EB] to-[#1E40AF] text-white ring-2 ring-[#2463EB]/30 ring-offset-2"
                                    : isPast
                                      ? "bg-[#DBEAFE] text-[#2463EB] hover:bg-[#BFDBFE]"
                                      : "bg-[#F3F4F6] text-[#9CA3AF] hover:bg-[#E5E7EB]"
                                    }`}
                                  title={`Card ${absoluteIndex + 1}`}
                                >
                                  {absoluteIndex + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )) : (
                        <div className="flex flex-col items-center justify-center p-10 bg-[#F9FAFB] rounded-xl border border-dashed border-[#E5E7EB]">
                          <Loader2 className={`w-8 h-8 text-[#2463EB] mb-3 ${isStreaming ? 'animate-spin' : ''}`} />
                          <p className="text-xs text-[#6B7280] text-center">
                            {isStreaming ? "Generating study cards..." : "No cards available"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="mt-5 pt-5 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
                    <button
                      title="Previous Flashcard"
                      onClick={() => {
                        setCurrentCardIndex(Math.max(0, currentCardIndex - 1));
                        setIsFlipped(false);
                      }}
                      disabled={currentCardIndex === 0}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#2463EB]/30 hover:bg-[#EEF2FF] transition-all text-xs font-medium text-[#1F2937] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-[#E5E7EB]"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[#2463EB]" />
                      Previous
                    </button>
                    <button
                      title="Next Flashcard"
                      onClick={() => {
                        const len = dynamicFlashcards.length;
                        setCurrentCardIndex(Math.min(len - 1, currentCardIndex + 1));
                        setIsFlipped(false);
                      }}
                      disabled={currentCardIndex === dynamicFlashcards.length - 1 || dynamicFlashcards.length === 0}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 text-center">
                    <span className="text-xs font-medium text-[#6B7280]">
                      Card {currentCardIndex + 1} of {dynamicFlashcards.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Section - 9/12 Grid */}
              <div className="w-9/12 bg-[#F9FAFB] p-8 flex items-center justify-center">
                <div className="w-full max-w-4xl">
                  {/* The Flash Card */}
                  <div
                    className="relative h-[500px]"
                  >
                    <div
                      className={`relative w-full h-full transition-all duration-500 cursor-pointer [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : '[transform:rotateY(0deg)]'}`}
                      onClick={() => setIsFlipped(!isFlipped)}
                    >
                      {/* Front Side - Question */}
                      <div
                        className="absolute inset-0 bg-gradient-to-br from-[#E0E7FF] via-[#EEF2FF] to-[#E0E7FF] border-r-2 border-[#2463EB]/30 rounded-r-3xl p-10 flex flex-col h-full [backface-visibility:hidden]"
                      >
                        {/* Top Badges */}
                        <div className="flex items-center justify-between mb-6">
                          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2463EB]/10 to-[#1E40AF]/10 border border-[#2463EB]/20 text-sm font-medium text-[#2463EB]">
                            Question
                          </span>
                          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white text-xs font-semibold">
                            CARD {currentCardIndex + 1}
                          </span>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 flex flex-col items-center justify-center min-h-0">
                          {/* Question Icon and Label */}
                          <div className="flex items-center gap-2 mb-6">
                            <HelpCircle className="w-5 h-5 text-[#2463EB]" />
                            <span className="text-sm font-medium text-[#2463EB]">Question:</span>
                          </div>

                          {/* Question Text */}
                          <h3 className="text-3xl font-semibold text-[#1F2937] text-center leading-relaxed max-w-2xl px-4">
                            {dynamicFlashcards[currentCardIndex]?.front || "No content"}
                          </h3>
                        </div>

                        {/* Bottom Instruction */}
                        <div className="flex items-center justify-between pt-6 border-t border-[#2463EB]/10">
                          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#2463EB] animate-pulse"></div>
                            <span>Tap to reveal answer</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                            <span>Press</span>
                            <kbd className="px-2 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#6B7280] font-mono">Space</kbd>
                            <span>to flip</span>
                          </div>
                        </div>
                      </div>

                      {/* Back Side - Answer */}
                      <div
                        className="absolute inset-0 bg-gradient-to-br from-[#F0F9FA] via-white to-[#E8F4F6] border-r-2 border-green-500/30 rounded-r-3xl p-10 flex flex-col relative overflow-hidden h-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
                      >
                        {/* Left Accent Bar */}
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 to-green-600"></div>

                        {/* Top Badges */}
                        <div className="flex items-center justify-between mb-6">
                          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 border border-green-500/20 text-sm font-medium text-green-700 flex items-center gap-1.5">
                            <Check className="w-4 h-4" />
                            Answer
                          </span>
                          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white text-xs font-semibold">
                            CARD {currentCardIndex + 1}
                          </span>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 flex flex-col items-center justify-center pl-4 min-h-0">
                          {/* Answer Label */}
                          <div className="flex items-center gap-2 mb-6">
                            <Check className="w-5 h-5 text-green-600" />
                            <span className="text-sm font-medium text-green-700">Answer:</span>
                          </div>

                          {/* Answer Text */}
                          <div className="text-lg text-[#1F2937] leading-relaxed text-center whitespace-pre-line max-w-2xl px-4">
                            {dynamicFlashcards[currentCardIndex]?.back || "No content"}
                          </div>
                        </div>

                        {/* Bottom Instruction */}
                        <div className="flex items-center justify-between pt-6 border-t border-green-500/10">
                          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></div>
                            <span>Tap to see question again</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                            <span>Press</span>
                            <kbd className="px-2 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#6B7280] font-mono">Space</kbd>
                            <span>to flip</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== "search" && activeTab !== "quiz" && activeTab !== "infographic" && activeTab !== "youtube" && activeTab !== "flashcards" && (
            <div className="h-full flex items-center justify-center p-12 animate-in fade-in duration-300">
              <div className="text-center">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#39838E] to-[#2A646D] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-[#39838E]/30">
                  <Layers className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-semibold text-[#1F2937] mb-4">
                  Module Coming Soon
                </h3>
                <p className="text-lg text-[#6B7280]">
                  Coming soon...
                </p>
              </div>
            </div>
          )}

          {/* YouTube Tab */}
          {activeTab === "youtube" && (
            <div className="h-full overflow-y-auto scrollbar-hide p-8 animate-in fade-in duration-300">
              {/* YouTube Recommendations Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF0000] to-[#CC0000] flex items-center justify-center">
                    <Youtube className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#1F2937]">
                      YouTube Recommendations
                    </h3>
                    <p className="text-sm text-[#6B7280]">
                      {dynamicYoutubeVideos.length} videos about "{searchedTopic}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Video Cards Grid */}
              <div className="grid grid-cols-4 gap-6">
                {dynamicYoutubeVideos.length > 0 ? dynamicYoutubeVideos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => window.open(video.videoUrl, '_blank')}
                    className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden hover:shadow-2xl hover:border-[#39838E]/50 transition-all duration-500 group flex flex-col cursor-pointer transform hover:-translate-y-1"
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-[#F3F4F6] overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-[#FF0000] flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-2xl">
                          <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </div>
                      </div>
                      {/* Duration Badge */}
                      <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 text-white text-xs font-medium">
                        {video.duration}
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-4 flex flex-col flex-1">
                      {/* Channel Info */}
                      <div className="flex items-start gap-3 mb-3 flex-1">
                        <img
                          src={video.channelLogo}
                          alt={video.channel}
                          className="w-9 h-9 rounded-full bg-[#F3F4F6] flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-[#1F2937] text-sm leading-tight mb-2 line-clamp-2 group-hover:text-[#39838E] transition-colors">
                            {video.title}
                          </h4>
                          <p className="text-xs text-[#6B7280] font-medium mb-1">
                            {video.channel}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                            <span>{video.views} views</span>
                            <span>•</span>
                            <span>{video.uploadedAgo}</span>
                          </div>
                        </div>
                      </div>

                      {/* Watch on YouTube Button */}
                      <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20 text-[#2463EB] hover:from-[#2463EB] hover:to-[#1E40AF] hover:text-white font-bold text-sm transition-all duration-300 group/btn"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Watch on YouTube</span>
                      </a>
                    </div>
                  </div>
                )) : (
                  <div className="col-span-4 flex flex-col items-center justify-center p-20 bg-white rounded-3xl border border-dashed border-[#E5E7EB]">
                    <Loader2 className={`w-12 h-12 text-[#FF0000] mb-4 ${isLoading ? 'animate-spin' : ''}`} />
                    <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                      {isLoading ? "Searching YouTube..." : "No Videos Found"}
                    </h3>
                    <p className="text-[#6B7280] text-center max-w-md">
                      We are searching for relevant learning materials for "{searchedTopic}" on YouTube.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      );

      return (
      <>
        {/* Full Screen Overlay */}
        {isFullScreen && showResults && (
          <div
            className={`fixed inset-0 z-50 bg-white ${isExiting ? "animate-fade-out" : "animate-fade-in"}`}
          >
            {renderContent()}
          </div>
        )}

        {/* History Detail Modal */}
        {showHistoryModal && selectedHistoryItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm animate-fade-in"
              onClick={() => setShowHistoryModal(false)}
            />

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#F1F5F9]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-[#2463EB]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#1F2937]">{selectedHistoryItem.topic}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 rounded-md bg-[#EEF2FF] text-[10px] font-bold text-[#2463EB] uppercase tracking-wider">
                        {selectedHistoryItem.language}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                        Mixed
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#1F2937] transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                <div className="max-w-3xl mx-auto">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-[#2463EB]" />
                      <span className="text-xs font-bold text-[#64748B] uppercase tracking-[0.2em]">Session Study Material</span>
                    </div>
                    <button
                      onClick={() => setShowRawContent(!showRawContent)}
                      className="text-[10px] font-bold text-[#94A3B8] hover:text-[#2463EB] uppercase tracking-widest border border-[#E2E8F0] px-3 py-1 rounded-full transition-all"
                    >
                      {showRawContent ? "Show Rendered" : "Check Raw Data"}
                    </button>
                  </div>

                  <div className="prose prose-slate max-w-none pb-10">
                    {isDetailLoading ? (
                      <div className="flex flex-col items-center justify-center p-20 text-center">
                        <Loader2 className="w-12 h-12 text-[#2463EB] animate-spin mb-4" />
                        <h4 className="text-lg font-medium text-[#1F2937]">Fetching full content...</h4>
                        <p className="text-sm text-[#6B7280]">We are retrieving the detailed study material for you.</p>
                      </div>
                    ) : showRawContent ? (
                      <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] whitespace-pre-wrap font-mono text-xs text-[#64748B] selection:bg-[#2463EB] selection:text-white">
                        {selectedHistoryItem?.content || selectedHistoryItem?.data}
                      </div>
                    ) : (
                      renderMarkdown(selectedHistoryItem?.content || selectedHistoryItem?.data || "", false)
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-[#F1F5F9] bg-[#F8FAFC]/50">
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className="px-6 py-3 rounded-xl bg-white border border-[#E2E8F0] text-sm font-bold text-[#64748B] hover:bg-[#F1F5F9] transition-all"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDownloadPDF(selectedHistoryItem.topic, selectedHistoryItem.content)}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-[#2463EB] text-white text-sm font-bold hover:bg-[#1E40AF] shadow-lg shadow-blue-500/25 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Download className="w-4.5 h-4.5" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Simple Toast Notification */}
        {toastMsg && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] animate-slide-up">
            <div className="px-6 py-3 rounded-2xl bg-[#1E293B] text-white text-sm font-semibold shadow-2xl flex items-center gap-3 border border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              {toastMsg}
            </div>
          </div>
        )}

        {/* Normal View */}
        <div className="flex gap-0 h-full">
          {/* Left Section - Previous Topics (3 columns) */}
          <div className="w-[22%] bg-[#FAFBFC] p-6">
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-[#1F2937] mb-1">
                  Previously Viewed Topics
                </h2>
                <p className="text-sm text-[#6B7280]">
                  Continue your learning journey
                </p>
              </div>

              {/* Search and Calendar */}
              <div className="flex gap-3 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                  <input
                    type="text"
                    value={historySearchQuery}
                    onChange={(e) =>
                      setHistorySearchQuery(e.target.value)
                    }

                    autoComplete="off"
                    title="Search previously viewed topics"
                    placeholder="Search topics..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#E5E7EB] border border-[#D1D5DB] text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                  />
                </div>
                <button
                  title="Refresh History"
                  onClick={() => refetchHistory()}
                  className="w-11 h-11 rounded-lg bg-[#E5E7EB] border border-[#D1D5DB] flex items-center justify-center hover:bg-[#D1D5DB] hover:border-[#2463EB] transition-all group"
                >
                  <RefreshCw className={`w-4 h-4 text-[#6B7280] group-hover:text-[#2463EB] transition-colors ${isHistoryLoading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  title="Filter by Calendar"
                  className="w-11 h-11 rounded-lg bg-[#E5E7EB] border border-[#D1D5DB] flex items-center justify-center hover:bg-[#D1D5DB] hover:border-[#2463EB] transition-all group"
                >
                  <Calendar className="w-4 h-4 text-[#6B7280] group-hover:text-[#2463EB] transition-colors" />
                </button>

              </div>

              {/* Topics List */}
              <div className="flex-1 overflow-y-auto scrollbar-hide space-y-3">
                {isHistoryLoading ? (
                  <div className="flex flex-col items-center justify-center h-40 gap-3">
                    <Loader2 className="w-8 h-8 text-[#2463EB] animate-spin" />
                    <p className="text-sm text-[#6B7280]">Loading history...</p>
                  </div>
                ) : filteredHistory.length > 0 ? (
                  filteredHistory.map((topic: any) => (
                    <div
                      key={topic._id}
                      className="bg-white rounded-2xl p-4 border border-[#E5E7EB] hover:shadow-lg transition-all duration-300 group relative cursor-default h-[210px] flex flex-col"
                    >
                      {/* Hover eye icon */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <button
                          title="View Topic Details"
                          onClick={async (e) => {
                            e.stopPropagation();
                            setSelectedHistoryItem(topic);
                            setShowHistoryModal(true);
                            try {
                              const fullDetail = await getHistoryById(topic._id).unwrap();
                              setSelectedHistoryItem(fullDetail);
                            } catch (err) {
                              console.error("Failed to fetch history detail", err);
                            }
                          }}
                          className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#2463EB] text-white shadow-lg shadow-blue-500/30 hover:bg-[#1E40AF] transition-all transform hover:scale-110"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </button>
                      </div>
                      <h3 className="font-bold text-[#1F2937] text-base mb-2 group-hover:text-[#2463EB] transition-colors line-clamp-1 pr-10 flex-shrink-0">
                        {topic.topic}
                      </h3>

                      <div className="flex-1 overflow-y-auto scrollbar-hide text-xs text-[#64748B] leading-relaxed mb-4 whitespace-pre-line font-medium pr-1 custom-scroll">
                        {cleanSummary(topic.content)}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#F1F5F9] flex-shrink-0">
                        <span className="text-[10px] font-medium text-[#94A3B8]">
                          {formatDateTime(topic.created_at)}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#F1F5F9] text-[10px] font-bold text-[#64748B] border border-[#E2E8F0]">
                          {topic.language}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-3">
                      <Database className="w-6 h-6 text-[#9CA3AF]" />
                    </div>
                    <p className="text-sm font-medium text-[#6B7280]">No history found</p>
                    <p className="text-xs text-[#9CA3AF] mt-1">Your learning journey starts here</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Section - AI Search (9 columns) */}
          <div className="flex-1 bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF]">
            {!showResults ? (
              // Search Interface
              <div className="flex items-center justify-center h-full p-12">
                <div className="w-full max-w-3xl">
                  {/* AI Brain Icon */}
                  <div className="flex justify-center mb-8">
                    <div className="relative">
                      {/* Animated glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                      <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                        <Brain className="w-12 h-12 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Title and Subtext */}
                  <div className="text-center mb-10">
                    <h1 className="text-4xl font-semibold text-[#1F2937] mb-3">
                      AI-Powered Learning Assistant
                    </h1>
                    <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
                      Ask anything about UPSC syllabus, current
                      affairs, or any topic. Get instant,
                      intelligent answers with references.
                    </p>
                  </div>

                  {/* Search Input and Language Selector */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                      <input
                        type="text"
                        value={aiSearchQuery}
                        onChange={(e) => {
                          setAiSearchQuery(e.target.value);
                          setShowSuggestions(true);
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSearch();
                        }}
                        autoComplete="off"
                        title="Ask AI Learning Assistant"
                        placeholder="Ask me anything about UPSC preparation..."
                        className="w-full pl-14 pr-5 py-4 rounded-2xl bg-white border border-[#E5E7EB] text-base text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                      />
                      {/* Wikipedia Suggestions Dropdown */}
                      {showSuggestions && wikipediaSuggestions.length > 0 && (
                        <div
                          ref={suggestionsRef}
                          className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-[#E5E7EB] shadow-xl z-50 max-h-60 overflow-y-auto"
                        >
                          {wikipediaSuggestions.map((suggestion, index) => (
                            <button
                              key={index}
                              title={`Select suggestion: ${suggestion}`}
                              onClick={() => {
                                setAiSearchQuery(suggestion);
                                setShowSuggestions(false);
                              }}
                              className="w-full text-left px-5 py-3 hover:bg-[#EEF2FF] text-[#374151] text-sm transition-colors border-b border-[#F3F4F6] last:border-0"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Language Selector */}
                    <div className="relative">
                      <select
                        title="Select Language"
                        value={selectedLanguage}
                        onChange={(e) =>
                          setSelectedLanguage(e.target.value)
                        }
                        className="appearance-none pl-5 pr-12 py-4 rounded-2xl bg-white border border-[#E5E7EB] text-base text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all cursor-pointer font-medium min-w-[160px]"
                      >
                        {languages.map((lang) => (
                          <option key={lang} value={lang}>
                            {lang}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280] pointer-events-none" />
                    </div>
                  </div>

                  {/* Search Button */}
                  <button
                    onClick={handleSearch}
                    disabled={isLoading || !aiSearchQuery.trim()}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-lg hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Searching...
                      </span>
                    ) : (
                      "Start Learning with AI"
                    )}
                  </button>

                  {/* Removed Quick Suggestions as requested */}
                </div>
              </div>
            ) : (
              // Search Results
              <div className="h-full flex flex-col">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border-b border-[#E5E7EB] px-8 py-4">
                  <div className="flex items-center justify-between">
                    {/* Left: Topic Info */}
                    <div className="flex-1">
                      <h2 className="text-2xl font-semibold text-[#1F2937] mb-3">
                        {searchedTopic}
                      </h2>
                      {/* Language Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[#6B7280]">
                          Language:
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#E0E7FF] border border-[#2463EB]/20 text-xs font-medium text-[#2463EB]">
                          {selectedLanguage}
                        </span>
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-3 ml-6">
                      <button
                        title="Back to search interface"
                        onClick={handleBackToSearch}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:text-[#2463EB] hover:border-[#2463EB] hover:bg-[#EEF2FF] transition-all"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Search
                      </button>
                      <button
                        title={isFullScreen ? "Exit Full Screen" : "View in Full Screen"}
                        onClick={toggleFullScreen}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:text-[#2463EB] hover:border-[#2463EB] hover:bg-[#EEF2FF] transition-all"
                      >
                        {isFullScreen ? (
                          <Minimize2 className="w-4 h-4" />
                        ) : (
                          <Maximize2 className="w-4 h-4" />
                        )}
                        {isFullScreen
                          ? "Exit Full Screen"
                          : "Full Screen"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tabs Section */}
                <div className="bg-white border-b border-[#E5E7EB] px-8 py-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {[
                        {
                          id: "search",
                          label: "Search",
                          icon: Brain,
                        },
                        {
                          id: "quiz",
                          label: "Quiz",
                          icon: CheckCircle,
                        },
                        {
                          id: "infographic",
                          label: "Visual Infographics",
                          icon: BarChart2,
                        },
                        {
                          id: "youtube",
                          label: "YouTube",
                          icon: Play,
                        },
                        {
                          id: "flashcards",
                          label: "Flash Cards",
                          icon: Layers,
                        },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            title={tab.label}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ease-in-out transform ${isActive
                              ? "bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white scale-105"
                              : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#1F2937] hover:scale-105"
                              }`}
                          >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Word Count Badge */}
                    <div className="px-4 py-2 rounded-full bg-[#EEF2FF] border border-[#2463EB]/20 text-sm font-medium text-[#2463EB]">
                      📊 Word Count: {getWordCount(streamedContent).toLocaleString()} words
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 overflow-hidden">
                  {activeTab === "search" && (
                    <div className="h-full overflow-y-auto scrollbar-hide p-8 animate-in fade-in duration-300">
                      {/* AI Generated Content */}
                      <div className="w-full">
                        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 space-y-6">
                          <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-[#1F2937]">
                              Understanding {searchedTopic}
                            </h3>

                            <div className="flex items-center gap-4">
                              {/* TTS Controls */}
                              {streamedContent && (
                                <div className="flex items-center gap-3">
                                  <button
                                    onClick={() => isSpeaking ? handleStopSpeech() : handleStartSpeech(streamedContent)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all duration-300 ${isSpeaking
                                        ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                                        : "bg-[#EEF2FF] border-[#2463EB]/10 text-[#2463EB] hover:bg-[#E0E7FF]"
                                      }`}
                                  >
                                    {isSpeaking ? (
                                      <>
                                        <VolumeX className="w-4 h-4" />
                                        <span className="text-sm font-semibold">Stop</span>
                                      </>
                                    ) : (
                                      <>
                                        <Volume2 className="w-4 h-4" />
                                        <span className="text-sm font-semibold">Listen</span>
                                      </>
                                    )}
                                  </button>

                                  <div className="flex p-1 bg-[#F3F4F6] rounded-xl border border-[#E5E7EB]">
                                    <button
                                      onClick={() => setVoiceType("Female")}
                                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${voiceType === "Female"
                                          ? "bg-white text-[#2463EB] shadow-sm"
                                          : "text-[#6B7280] hover:text-[#4B5563]"
                                        }`}
                                    >
                                      Female
                                    </button>
                                    <button
                                      onClick={() => setVoiceType("Male")}
                                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${voiceType === "Male"
                                          ? "bg-white text-[#2463EB] shadow-sm"
                                          : "text-[#6B7280] hover:text-[#4B5563]"
                                        }`}
                                    >
                                      Male
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            {streamedContent ? renderMarkdown(filterTechnicalContent(streamedContent)) : (
                              <div className="flex flex-col items-center justify-center p-20 text-center">
                                <Loader2 className="w-12 h-12 text-[#2463EB] animate-spin mb-4" />
                                <h4 className="text-lg font-medium text-[#1F2937]">Generating insights...</h4>
                                <p className="text-sm text-[#6B7280]">Our AI is processing "{searchedTopic}" for you.</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quiz Tab */}
                  {activeTab === "quiz" && !showQuiz && quizData.length === 0 && (
                    <div className="h-full flex items-center justify-center p-8 animate-in fade-in duration-300">
                      <div className="w-full max-w-xl">
                        {/* Quiz Icon */}
                        <div className="flex justify-center mb-6">
                          <div className="relative">
                            {/* Animated glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-2xl blur-xl opacity-20 animate-pulse"></div>
                            <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                              <CheckCircle className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        </div>

                        {/* Title and Description */}
                        <div className="text-center mb-6">
                          <h2 className="text-2xl font-semibold text-[#1F2937] mb-2">
                            Generate Smart Quiz
                          </h2>
                          <p className="text-sm text-[#6B7280]">
                            Test your understanding with AI-generated questions
                          </p>
                        </div>

                        {/* Topic Badge */}
                        <div className="flex justify-center mb-6">
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20">
                            <Brain className="w-3.5 h-3.5 text-[#2463EB]" />
                            <span className="text-xs font-medium text-[#2463EB]">
                              Topic: {searchedTopic}
                            </span>
                          </div>
                        </div>

                        {/* Generation Status Info */}
                        {isStreaming && quizData.length === 0 && (
                          <div className="mb-5 p-3 rounded-lg bg-blue-50 border border-blue-100 flex items-center gap-3 animate-pulse">
                            <Loader2 className="w-4 h-4 text-[#2463EB] animate-spin" />
                            <span className="text-xs text-[#2463EB] font-medium">AI is still preparing your quiz...</span>
                          </div>
                        )}

                        {/* Configuration Card */}
                        <div className="bg-gradient-to-br from-[#F9FAFB] to-[#EEF2FF] rounded-xl border border-[#E5E7EB] p-5 mb-5">
                          {/* Single Row Configuration */}
                          <div className="grid grid-cols-3 gap-3">
                            {/* Number of Questions */}
                            <div>
                              <label className="block text-xs font-medium text-[#6B7280] mb-2">
                                Questions
                              </label>
                              <div className="relative">
                                <select
                                  title="Number of Questions"
                                  value={quizQuestions}
                                  onChange={(e) => setQuizQuestions(Number(e.target.value))}
                                  className="w-full appearance-none px-2.5 py-2 rounded-lg bg-white border border-[#E5E7EB] text-xs text-[#1F2937] font-medium focus:outline-none focus:border-[#2463EB] focus:ring-1 focus:ring-[#2463EB]/30 transition-all cursor-pointer"
                                >
                                  <option value={5}>5</option>
                                  <option value={10}>10</option>
                                  <option value={15}>15</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF] pointer-events-none" />
                              </div>
                            </div>

                            {/* Difficulty Level */}
                            <div>
                              <label className="block text-xs font-medium text-[#6B7280] mb-2">
                                Difficulty
                              </label>
                              <div className="relative">
                                <select
                                  title="Difficulty Level"
                                  value={quizDifficulty}
                                  onChange={(e) => setQuizDifficulty(e.target.value)}
                                  className="w-full appearance-none px-2.5 py-2 rounded-lg bg-white border border-[#E5E7EB] text-xs text-[#1F2937] font-medium focus:outline-none focus:border-[#2463EB] focus:ring-1 focus:ring-[#2463EB]/30 transition-all cursor-pointer"
                                >
                                  <option value="Beginner">Beginner</option>
                                  <option value="Intermediate">Intermediate</option>
                                  <option value="Advanced">Advanced</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF] pointer-events-none" />
                              </div>
                            </div>

                            {/* Language */}
                            <div>
                              <label className="block text-xs font-medium text-[#6B7280] mb-2">
                                Language
                              </label>
                              <div className="relative">
                                <select
                                  title="Quiz Language"
                                  value={quizLanguage}
                                  onChange={(e) => setQuizLanguage(e.target.value)}
                                  className="w-full appearance-none px-2.5 py-2 rounded-lg bg-white border border-[#E5E7EB] text-xs text-[#1F2937] font-medium focus:outline-none focus:border-[#2463EB] focus:ring-1 focus:ring-[#2463EB]/30 transition-all cursor-pointer"
                                >
                                  {languages.map((lang) => (
                                    <option key={lang} value={lang}>
                                      {lang}
                                    </option>
                                  ))}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF] pointer-events-none" />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Generate Button */}
                        <button
                          title="Generate Quiz"
                          onClick={handleGenerateQuiz}
                          disabled={isGeneratingQuiz || (isStreaming && quizData.length === 0)}
                          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-sm hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                          {isGeneratingQuiz ? (
                            <span className="flex items-center justify-center gap-2">
                              <span className="flex gap-1">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0ms]"></span>
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:150ms]"></span>
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:300ms]"></span>
                              </span>
                            </span>
                          ) : isStreaming && quizData.length === 0 ? (
                            <span className="flex items-center justify-center gap-2">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Streaming Questions...
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-2">
                              <Sparkles className="w-4 h-4" />
                              Generate Quiz
                            </span>
                          )}
                        </button>

                        {/* Info Text */}
                        <p className="text-center text-xs text-[#9CA3AF] mt-3">
                          AI will generate questions based on your selected preferences
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Quiz Interface Auto-loader */}
                  {activeTab === "quiz" && !showQuiz && quizData.length > 0 && (
                    <div className="h-full flex items-center justify-center p-8 animate-in fade-in duration-300">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-[#1F2937]">Quiz Data Ready!</h3>
                        <p className="text-sm text-[#6B7280]">AI has successfully prepared your questions.</p>
                        <button
                          onClick={handleGenerateQuiz}
                          className="mt-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-sm hover:scale-[1.02] transition-all"
                        >
                          Start Dynamic Quiz
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Quiz Interface - Normal View */}
                  {activeTab === "quiz" && showQuiz && quizData.length > 0 && !showSuccessScreen && (
                    <div className="h-full flex flex-col animate-in fade-in duration-300">
                      {/* Quiz Content - 8/4 Grid */}
                      <div className="flex-1 overflow-hidden">
                        <div className="h-full grid grid-cols-12 gap-5 p-6">
                          {/* Left Section - Question & Options (8 columns) */}
                          <div className="col-span-8 flex flex-col">
                            <div className="flex-1 overflow-y-auto pr-3 space-y-5">
                              {/* Quiz Header - Moved Inside */}
                              <div className="flex items-center justify-between mb-6">
                                {/* Left Side */}
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 flex items-center justify-center">
                                    <CheckCircle className="w-4 h-4 text-[#2463EB]" />
                                  </div>
                                  <div>
                                    <h3 className="text-xs font-medium text-[#1F2937]">
                                      {searchedTopic}
                                    </h3>
                                    <p className="text-xs text-[#6B7280]">
                                      Question {currentQuestion + 1} of {quizData.length}
                                    </p>
                                  </div>
                                </div>

                                {/* Right Side */}
                                <div className="flex items-center gap-3">
                                  <div className="px-3 py-1 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20">
                                    <span className="text-xs font-medium text-[#2463EB]">
                                      {quizDifficulty}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Question */}
                              <div>
                                <h2 className="text-xl font-semibold text-[#1F2937] leading-relaxed">
                                  {quizData[currentQuestion].question}
                                </h2>
                              </div>

                              {/* Options */}
                              <div className="space-y-3">
                                {quizData[currentQuestion].options.map((option: string, index: number) => {
                                  const isSelected = selectedAnswer === index;
                                  const isCorrect = index === quizData[currentQuestion].correctAnswer;
                                  const showCorrectStyle = showAnswer && isCorrect;
                                  const showWrongStyle = showAnswer && isSelected && !isCorrect;

                                  return (
                                    <button
                                      key={index}
                                      title={`Option ${index + 1}: ${option}`}
                                      onClick={() => {
                                        if (!showAnswer) {
                                          setSelectedAnswer(index);
                                          const newAnswers = [...userAnswers];
                                          newAnswers[currentQuestion] = index;
                                          setUserAnswers(newAnswers);
                                        }
                                      }}
                                      disabled={showAnswer}
                                      className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all duration-200 ${showCorrectStyle
                                        ? "border-green-500 bg-green-50"
                                        : showWrongStyle
                                          ? "border-red-500 bg-red-50"
                                          : isSelected
                                            ? "border-[#2463EB] bg-[#EEF2FF]"
                                            : "border-[#E5E7EB] bg-white hover:border-[#2463EB]/50 hover:bg-[#F9FAFB]"
                                        } ${showAnswer ? "cursor-default" : "cursor-pointer"}`}
                                    >
                                      <div className="flex items-center gap-3">
                                        <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${showCorrectStyle
                                          ? "border-green-500 bg-green-500"
                                          : showWrongStyle
                                            ? "border-red-500 bg-red-500"
                                            : isSelected
                                              ? "border-[#2463EB] bg-[#2463EB]"
                                              : "border-[#D1D5DB]"
                                          }`}>
                                          {showCorrectStyle && <Check className="w-3.5 h-3.5 text-white" />}
                                          {showWrongStyle && <X className="w-3.5 h-3.5 text-white" />}
                                          {!showAnswer && isSelected && (
                                            <div className="w-2 h-2 bg-white rounded-full"></div>
                                          )}
                                        </div>
                                        <span className="flex-1 text-sm text-[#374151]">
                                          {option}
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Navigation Buttons */}
                            <div className="flex items-center justify-between gap-3 pt-5 border-t border-[#E5E7EB] mt-5">
                              <button
                                title="Previous Question"
                                onClick={handlePreviousQuestion}
                                disabled={currentQuestion === 0}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E7EB] bg-white text-[#374151] font-medium text-xs hover:bg-[#F9FAFB] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                                Previous
                              </button>

                              <div className="flex gap-2.5">
                                {/* Show Answer / Next / Submit button */}
                                {!showAnswer && selectedAnswer !== null && (
                                  <button
                                    title="Show Answer"
                                    onClick={handleShowAnswer}
                                    className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-xs hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all"
                                  >
                                    Show Answer
                                  </button>
                                )}

                                {showAnswer && currentQuestion < quizData.length - 1 && (
                                  <button
                                    title="Next Question"
                                    onClick={handleNextQuestion}
                                    className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-xs hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all"
                                  >
                                    Next
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  </button>
                                )}

                                {showAnswer && currentQuestion === quizData.length - 1 && (
                                  <button
                                    title="Submit Quiz"
                                    onClick={handleSubmitQuiz}
                                    disabled={isSubmittingQuiz}
                                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold text-xs hover:shadow-lg hover:shadow-green-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                  >
                                    {isSubmittingQuiz ? (
                                      <span className="flex items-center gap-2">
                                        <Loader2 className="w-3 h-3 animate-spin" />
                                        Submitting...
                                      </span>
                                    ) : (
                                      "Submit Quiz"
                                    )}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Right Section - Answer Feedback (4 columns) */}
                          <div className="col-span-4">
                            <div className="h-full flex items-start justify-center pt-2">
                              {!showAnswer ? (
                                <div className="w-full bg-gradient-to-br from-[#F9FAFB] to-[#F0F9FA] rounded-2xl border border-[#E5E7EB] flex flex-col items-center justify-center p-8 text-center">
                                  <div className="flex justify-center mb-4">
                                    <div className="w-14 h-14 rounded-full bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
                                      <Info className="w-7 h-7 text-[#9CA3AF]" />
                                    </div>
                                  </div>
                                  <h4 className="text-sm font-semibold text-[#374151] mb-2">
                                    Select Your Answer
                                  </h4>
                                  <p className="text-xs text-[#6B7280]">
                                    Choose an option and click &quot;Show Answer&quot;
                                  </p>
                                </div>
                              ) : (
                                <div className={`w-full rounded-2xl border-2 p-6 flex flex-col items-center ${selectedAnswer === quizData[currentQuestion].correctAnswer
                                  ? "border-green-400 bg-gradient-to-br from-green-50 to-emerald-50"
                                  : "border-red-300 bg-gradient-to-br from-red-50 to-rose-50"
                                  } shadow-sm`}>
                                  {/* Result Icon */}
                                  <div className="flex justify-center mb-4">
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform scale-110 ${selectedAnswer === quizData[currentQuestion].correctAnswer
                                      ? "bg-green-500 shadow-green-500/30"
                                      : "bg-red-500 shadow-red-500/30"
                                      }`}>
                                      {selectedAnswer === quizData[currentQuestion].correctAnswer ? (
                                        <Check className="w-8 h-8 text-white" />
                                      ) : (
                                        <X className="w-8 h-8 text-white" />
                                      )}
                                    </div>
                                  </div>

                                  {/* Result Text */}
                                  <h4 className={`text-2xl font-black text-center mb-6 uppercase tracking-tight ${selectedAnswer === quizData[currentQuestion].correctAnswer
                                    ? "text-green-700"
                                    : "text-red-700 font-bold"
                                    }`}>
                                    {selectedAnswer === quizData[currentQuestion].correctAnswer
                                      ? "Correct!"
                                      : "Incorrect"}
                                  </h4>

                                  {/* Correct Answer Box (Image 1 Style) */}
                                  <div className="space-y-4 w-full">
                                    {selectedAnswer !== quizData[currentQuestion].correctAnswer && (
                                      <div className="p-4 bg-white rounded-xl border border-green-300 w-full shadow-sm">
                                        <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-2">
                                          CORRECT ANSWER:
                                        </p>
                                        <p className="text-sm font-bold text-[#1F2937] leading-tight">
                                          {quizData[currentQuestion].options[quizData[currentQuestion].correctAnswer]}
                                        </p>
                                      </div>
                                    )}

                                    {/* Explanation Box (Image 1 Style) */}
                                    <div className="bg-white rounded-xl p-4 border border-gray-100 w-full shadow-sm">
                                      <p className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest mb-2">
                                        EXPLANATION:
                                      </p>
                                      <p className="text-xs text-[#4B5563] leading-relaxed font-medium">
                                        {quizData[currentQuestion].explanation}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quiz Success Screen - Normal View */}
                  {activeTab === "quiz" && showSuccessScreen && (
                    <div className="h-full flex items-center justify-center p-8 animate-in fade-in duration-500">
                      <div className="max-w-3xl w-full bg-white rounded-xl border border-[#E5E7EB] p-6">
                        {/* Horizontal Layout */}
                        <div className="grid grid-cols-2 gap-6">
                          {/* Left Side - Icon, Title, Subtext */}
                          <div className="flex flex-col justify-center items-center text-center">
                            {/* Trophy Icon */}
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/20 mb-3">
                              <Trophy className="w-8 h-8 text-white" />
                            </div>

                            {/* Title */}
                            <h2 className="text-2xl font-bold text-[#1F2937] mb-1.5">
                              Quiz Completed! 🎉
                            </h2>

                            {/* Subtext */}
                            <p className="text-sm text-[#6B7280]">
                              Great job! You've successfully completed the quiz.
                            </p>
                          </div>

                          {/* Right Side - Quiz Summary & Buttons */}
                          <div className="flex flex-col gap-3">
                            {/* Quiz Summary */}
                            <div className="bg-gradient-to-br from-[#F9FAFB] to-[#F0F9FA] rounded-lg border border-[#E5E7EB] p-5 space-y-2.5">
                              {/* Topic */}
                              <div className="flex items-center justify-between py-1.5 border-b border-[#E5E7EB]">
                                <span className="text-xs font-medium text-[#6B7280]">Topic</span>
                                <span className="text-sm font-semibold text-[#1F2937]">{searchedTopic}</span>
                              </div>

                              {/* Difficulty */}
                              <div className="flex items-center justify-between py-1.5 border-b border-[#E5E7EB]">
                                <span className="text-xs font-medium text-[#6B7280]">Difficulty Level</span>
                                <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#F0F9FA] to-[#E8F4F6] border border-[#39838E]/20 text-xs font-medium text-[#39838E]">
                                  {quizDifficulty}
                                </span>
                              </div>

                              {/* Correct Answers */}
                              <div className="flex items-center justify-between py-1.5 border-b border-[#E5E7EB]">
                                <span className="text-xs font-medium text-[#6B7280]">Correct Answers</span>
                                <span className="text-sm font-semibold text-green-600">
                                  {quizScore} / {quizData.length}
                                </span>
                              </div>

                              {/* Score & Grade */}
                              <div className="flex items-center justify-between py-1.5">
                                <span className="text-xs font-medium text-[#6B7280]">Score & Grade</span>
                                <div className="flex items-center gap-2.5">
                                  <span className="text-lg font-bold text-[#39838E]">
                                    {Math.round((quizScore / quizData.length) * 100)}%
                                  </span>
                                  <span className="px-2.5 py-1 rounded-md bg-[#F0F9FA] border border-[#39838E]/30 text-base font-bold text-[#39838E]">
                                    {getGrade(Math.round((quizScore / quizData.length) * 100))}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-2.5">
                              <button
                                onClick={handleTryAnotherQuiz}
                                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#39838E] to-[#2A646D] text-white font-semibold text-sm hover:shadow-xl hover:shadow-[#39838E]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                              >
                                Try Another Quiz
                              </button>
                              <button
                                onClick={() => {
                                  setShowSuccessScreen(false);
                                  setCurrentQuestion(0);
                                  setShowAnswer(true);
                                }}
                                className="w-full py-2.5 rounded-lg border border-[#39838E] text-[#39838E] font-semibold text-sm hover:bg-[#F0F9FA] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                              >
                                Preview Answer
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Infographic Tab */}
                  {activeTab === "infographic" && (
                    <div className="h-full flex flex-col p-6 animate-in fade-in duration-300 overflow-y-auto scrollbar-hide">
                      {/* Top Section */}
                      <div className="flex items-center justify-between mb-6">
                        {/* Left Side */}
                        <div className="flex items-center gap-5">
                          <div>
                            <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                              Visual Infographic
                            </h3>
                            <div className="flex items-center gap-3">
                              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#F0F9FA] to-[#E8F4F6] border border-[#39838E]/20">
                                <Brain className="w-3.5 h-3.5 text-[#39838E]" />
                                <span className="text-xs font-medium text-[#39838E]">
                                  {searchedTopic}
                                </span>
                              </div>
                              <div className="px-2.5 py-1 rounded-full bg-[#F3F4F6] text-xs font-medium text-[#6B7280]">
                                {dynamicInfographics.length} cards
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Side - Regenerate */}
                        <button
                          title="Regenerate Infographic"
                          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] hover:border-[#39838E] transition-all group"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#39838E] group-hover:rotate-180 transition-all duration-500" />
                          <span className="text-xs font-medium text-[#6B7280] group-hover:text-[#39838E]">
                            Regenerate
                          </span>
                        </button>
                      </div>

                      {/* Infographic Cards Grid - 2 rows x 4 columns */}
                      <div className="grid grid-cols-4 gap-5">
                        {dynamicInfographics.length > 0 ? dynamicInfographics.map((card, index) => {
                          const iconSet = [Database, Layers, Cpu, BookOpen, Network, BarChart2, TrendingUp, Target, Lightbulb];
                          const colorSet = [
                            { bg: 'bg-[#EFF6FF]', border: 'border-[#DBEAFE]', icon: 'text-[#2563EB]', iconBg: 'bg-[#DBEAFE]' }, // Blue
                            { bg: 'bg-[#FFF7ED]', border: 'border-[#FFEDD5]', icon: 'text-[#EA580C]', iconBg: 'bg-[#FFEDD5]' }, // Orange
                            { bg: 'bg-[#F5F3FF]', border: 'border-[#EDE9FE]', icon: 'text-[#7C3AED]', iconBg: 'bg-[#EDE9FE]' }, // Purple
                            { bg: 'bg-[#F0FDF4]', border: 'border-[#DCFCE7]', icon: 'text-[#16A34A]', iconBg: 'bg-[#DCFCE7]' }, // Green
                            { bg: 'bg-[#FEF2F2]', border: 'border-[#FEE2E2]', icon: 'text-[#DC2626]', iconBg: 'bg-[#FEE2E2]' }, // Red
                            { bg: 'bg-[#FDF2F8]', border: 'border-[#FCE7F3]', icon: 'text-[#DB2777]', iconBg: 'bg-[#FCE7F3]' }, // Pink
                          ];
                          const style = colorSet[index % colorSet.length];
                          const IconComponent = iconSet[index % iconSet.length];

                          return (
                            <div
                              key={index}
                              title={`View details for ${card.question}`}
                              onClick={() => setSelectedCard(card)}
                              className={`rounded-2xl ${style.bg} border ${style.border} hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col p-5 h-full min-h-[160px]`}
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div className={`w-10 h-10 rounded-xl ${style.iconBg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                                  <IconComponent className={`w-5 h-5 ${style.icon}`} />
                                </div>
                              </div>

                              <div className="flex-1">
                                <h4 className="text-sm font-bold text-[#1F2937] mb-2 leading-tight group-hover:text-[#2563EB] transition-colors">
                                  {card.question || card.title}
                                </h4>
                                <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">
                                  {card.answer || card.description || 'Brief overview'}
                                </p>
                              </div>

                              <div className="flex items-center justify-between pt-3 mt-4 border-t border-black/5">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${card.difficulty === "Beginner" ? "bg-green-100 text-green-700" :
                                    card.difficulty === "Intermediate" ? "bg-amber-100 text-amber-700" :
                                      "bg-red-100 text-red-700"
                                  }`}>
                                  {card.difficulty || 'Mixed'}
                                </span>
                                <div className={`w-7 h-7 rounded-full bg-white/80 flex items-center justify-center shadow-sm group-hover:bg-white`}>
                                  <Eye className={`w-3.5 h-3.5 ${style.icon}`} />
                                </div>
                              </div>
                            </div>
                          );
                        }) : (
                          <div className="col-span-4 flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-dashed border-[#E5E7EB]">
                            <Loader2 className={`w-10 h-12 text-[#39838E] mb-3 ${isStreaming ? 'animate-spin' : ''}`} />
                            <h4 className="text-base font-semibold text-[#1F2937] mb-1">
                              {isStreaming ? "Generating Visuals..." : "No Infographics"}
                            </h4>
                            <p className="text-xs text-[#6B7280] text-center">
                              AI is creating visual cards for this topic.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Flash Cards Tab - Normal View */}
                  {activeTab === "flashcards" && (
                    <div className="h-full flex animate-in fade-in duration-300">
                      {/* Left Section - 3/12 Grid */}
                      <div className="w-3/12 border-r border-[#E5E7EB] bg-[#FAFBFC] p-5 flex flex-col">
                        {/* Header */}
                        <div className="mb-5">
                          <h3 className="text-base font-semibold text-[#1F2937] mb-2">
                            {searchedTopic}
                          </h3>

                          {/* Progress Bar */}
                          <div className="mb-3.5 p-3.5 bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] rounded-xl border border-[#2463EB]/10">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-medium text-[#2463EB]">Progress</span>
                              <span className="text-[10px] font-semibold text-[#1F2937]">
                                {currentCardIndex + 1} / {dynamicFlashcards.length || 0}
                              </span>
                            </div>
                            <div className="relative h-1.5 bg-white/60 rounded-full overflow-hidden">
                              <div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${dynamicFlashcards.length > 0 ? ((currentCardIndex + 1) / dynamicFlashcards.length) * 100 : 0}%` } as React.CSSProperties}
                              ></div>
                            </div>
                            <div className="mt-1.5 text-center">
                              <span className="text-[9px] font-medium text-[#6B7280]">
                                {dynamicFlashcards.length > 0 ? Math.round(((currentCardIndex + 1) / dynamicFlashcards.length) * 100) : 0}% Complete
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-[#6B7280]">
                            {dynamicFlashcards.length} AI-Generated Study Cards
                          </p>
                        </div>

                        {/* Card Indicators */}
                        <div className="flex-1 bg-white rounded-xl border border-[#E5E7EB] p-4 flex flex-col">
                          <div className="flex-1 overflow-y-auto scrollbar-hide">
                            {/* Dots Grid */}
                            <div className="space-y-2.5">
                              {dynamicFlashcards.length > 0 ? Array.from({ length: Math.ceil(dynamicFlashcards.length / 6) }).map((_, rowIndex) => (
                                <div key={rowIndex}>
                                  <div className="grid grid-cols-6 gap-1.5">
                                    {dynamicFlashcards.slice(rowIndex * 6, (rowIndex + 1) * 6).map((_, cardIndex) => {
                                      const absoluteIndex = rowIndex * 6 + cardIndex;
                                      const isActive = absoluteIndex === currentCardIndex;
                                      const isPast = absoluteIndex < currentCardIndex;
                                      return (
                                        <button
                                          key={absoluteIndex}
                                          onClick={() => {
                                            setCurrentCardIndex(absoluteIndex);
                                            setIsFlipped(false);
                                          }}
                                          className={`w-6 h-6 rounded-full transition-all flex items-center justify-center text-xs font-medium ${isActive
                                            ? "bg-gradient-to-br from-[#2463EB] to-[#1E40AF] text-white ring-2 ring-[#2463EB]/30 ring-offset-1"
                                            : isPast
                                              ? "bg-[#DBEAFE] text-[#2463EB] hover:bg-[#BFDBFE]"
                                              : "bg-[#F3F4F6] text-[#9CA3AF] hover:bg-[#E5E7EB]"
                                            }`}
                                          title={`Card ${absoluteIndex + 1}`}
                                        >
                                          {absoluteIndex + 1}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              )) : (
                                <div className="flex flex-col items-center justify-center p-8 bg-[#F9FAFB] rounded-xl border border-dashed border-[#E5E7EB]">
                                  <Loader2 className={`w-8 h-8 text-[#2463EB] mb-2 ${isStreaming ? 'animate-spin' : ''}`} />
                                  <p className="text-[10px] text-[#6B7280] text-center">
                                    {isStreaming ? "Generating cards..." : "No cards"}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Navigation Buttons */}
                          <div className="mt-4 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
                            <button
                              title="Previous Flashcard"
                              onClick={() => {
                                setCurrentCardIndex(Math.max(0, currentCardIndex - 1));
                                setIsFlipped(false);
                              }}
                              disabled={currentCardIndex === 0}
                              className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#2463EB]/30 hover:bg-[#EEF2FF] transition-all text-xs font-medium text-[#1F2937] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-[#E5E7EB]"
                            >
                              <ChevronLeft className="w-3 h-3 text-[#2463EB]" />
                              Previous
                            </button>
                            <button
                              title="Next Flashcard"
                              onClick={() => {
                                setCurrentCardIndex(Math.min(dynamicFlashcards.length - 1, currentCardIndex + 1));
                                setIsFlipped(false);
                              }}
                              disabled={currentCardIndex === dynamicFlashcards.length - 1 || dynamicFlashcards.length === 0}
                              className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              Next
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Progress Indicator */}
                          <div className="mt-2.5 text-center">
                            <span className="text-xs font-medium text-[#6B7280]">
                              Card {currentCardIndex + 1} of {dynamicFlashcards.length}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Section - 9/12 Grid */}
                      <div className="w-9/12 bg-[#F9FAFB] p-6 flex items-center justify-center">
                        <div className="w-full max-w-3xl">
                          {/* The Flash Card */}
                          <div
                            className="relative h-[450px]"
                          >
                            <div
                              className={`relative w-full h-full transition-all duration-500 cursor-pointer [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : '[transform:rotateY(0deg)]'}`}
                              onClick={() => setIsFlipped(!isFlipped)}
                            >
                              {/* Front Side - Question */}
                              <div
                                className="absolute inset-0 bg-gradient-to-br from-[#E0E7FF] via-[#EEF2FF] to-[#E0E7FF] border-r-2 border-[#2463EB]/30 rounded-r-2xl p-8 flex flex-col h-full [backface-visibility:hidden]"
                              >
                                {/* Top Badges */}
                                <div className="flex items-center justify-between mb-5">
                                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#2463EB]/10 to-[#1E40AF]/10 border border-[#2463EB]/20 text-xs font-medium text-[#2463EB]">
                                    Question
                                  </span>
                                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white text-xs font-semibold">
                                    CARD {currentCardIndex + 1}
                                  </span>
                                </div>

                                {/* Content Area */}
                                <div className="flex-1 flex flex-col items-center justify-center min-h-0">
                                  {/* Question Icon and Label */}
                                  <div className="flex items-center gap-2 mb-5">
                                    <HelpCircle className="w-4 h-4 text-[#2463EB]" />
                                    <span className="text-xs font-medium text-[#2463EB]">Question:</span>
                                  </div>

                                  {/* Question Text */}
                                  <h3 className="text-2xl font-semibold text-[#1F2937] text-center leading-relaxed max-w-xl">
                                    {dynamicFlashcards[currentCardIndex]?.front || dynamicFlashcards[currentCardIndex]?.question || "Select a card..."}
                                  </h3>
                                </div>

                                {/* Bottom Instruction */}
                                <div className="flex items-center justify-between pt-5 border-t border-[#2463EB]/10">
                                  <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                                    <div className="w-1 h-1 rounded-full bg-[#2463EB] animate-pulse"></div>
                                    <span>Tap to reveal answer</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                                    <span>Press</span>
                                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#6B7280] font-mono text-xs">Space</kbd>
                                  </div>
                                </div>
                              </div>

                              {/* Back Side - Answer */}
                              <div
                                className="absolute inset-0 bg-gradient-to-br from-[#F0F9FA] via-white to-[#E8F4F6] border-r-2 border-green-500/30 rounded-r-2xl p-8 flex flex-col relative overflow-hidden h-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
                              >
                                {/* Left Accent Bar */}
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 to-green-600"></div>

                                {/* Top Badges */}
                                <div className="flex items-center justify-between mb-5">
                                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 border border-green-500/20 text-xs font-medium text-green-700 flex items-center gap-1">
                                    <Check className="w-3 h-3" />
                                    Answer
                                  </span>
                                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white text-xs font-semibold">
                                    CARD {currentCardIndex + 1}
                                  </span>
                                </div>

                                {/* Content Area */}
                                <div className="flex-1 flex flex-col items-center justify-center pl-3 min-h-0">
                                  {/* Answer Label */}
                                  <div className="flex items-center gap-2 mb-5">
                                    <Check className="w-4 h-4 text-green-600" />
                                    <span className="text-xs font-medium text-green-700">Answer:</span>
                                  </div>

                                  {/* Answer Text */}
                                  <div className="text-base text-[#1F2937] leading-relaxed text-center whitespace-pre-line max-w-xl">
                                    {dynamicFlashcards[currentCardIndex]?.back || dynamicFlashcards[currentCardIndex]?.answer || "Select a card..."}
                                  </div>
                                </div>

                                {/* Bottom Instruction */}
                                <div className="flex items-center justify-between pt-5 border-t border-green-500/10">
                                  <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                                    <div className="w-1 h-1 rounded-full bg-green-600 animate-pulse"></div>
                                    <span>Tap to see question again</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                                    <span>Press</span>
                                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#6B7280] font-mono text-xs">Space</kbd>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab !== "search" && activeTab !== "quiz" && activeTab !== "infographic" && activeTab !== "youtube" && activeTab !== "flashcards" && (
                    <div className="h-full flex items-center justify-center p-12 animate-in fade-in duration-300">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#39838E] to-[#2A646D] flex items-center justify-center mx-auto mb-6">
                          <Layers className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-semibold text-[#1F2937] mb-3">
                          Module Coming Soon
                        </h3>
                        <p className="text-[#6B7280]">
                          Coming soon...
                        </p>
                      </div>
                    </div>
                  )}

                  {/* YouTube Tab - Normal View */}
                  {activeTab === "youtube" && (
                    <div className="h-full overflow-y-auto scrollbar-hide p-6 animate-in fade-in duration-300">
                      {/* YouTube Recommendations Header */}
                      <div className="mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF0000] to-[#CC0000] flex items-center justify-center">
                            <Youtube className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-[#1F2937]">
                              YouTube Recommendations
                            </h3>
                            <p className="text-xs text-[#6B7280]">
                              {dynamicYoutubeVideos.length} videos about "{searchedTopic}"
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Video Cards Grid - 2 rows x 4 columns = 8 cards */}
                      <div className="grid grid-cols-4 gap-4">
                        {dynamicYoutubeVideos.length > 0 ? dynamicYoutubeVideos.map((video) => (
                          <div
                            key={video.id}
                            onClick={() => window.open(video.videoUrl, '_blank')}
                            className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-xl hover:border-[#39838E]/60 transition-all duration-500 group cursor-pointer flex flex-col transform hover:-translate-y-1"
                          >
                            {/* Thumbnail */}
                            <div className="relative aspect-video bg-[#F3F4F6] overflow-hidden">
                              <img
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                              {/* Play Button Overlay */}
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-[#FF0000] flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 shadow-xl">
                                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                                </div>
                              </div>
                              {/* Duration Badge */}
                              <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 text-white text-xs font-semibold">
                                {video.duration}
                              </div>
                            </div>

                            {/* Video Info */}
                            <div className="p-3 flex flex-col flex-1">
                              {/* Channel Info */}
                              <div className="flex items-start gap-2 mb-3 flex-1">
                                <img
                                  src={video.channelLogo}
                                  alt={video.channel}
                                  className="w-8 h-8 rounded-full bg-[#F3F4F6] flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold text-[#1F2937] text-xs leading-tight mb-1.5 line-clamp-2 group-hover:text-[#39838E] transition-colors">
                                    {video.title}
                                  </h4>
                                  <p className="text-xs text-[#6B7280] font-medium mb-1">
                                    {video.channel}
                                  </p>
                                  <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                                    <span>{video.views} views</span>
                                    <span>•</span>
                                    <span>{video.uploadedAgo}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Watch on YouTube Button */}
                              <a
                                title="Watch explanation on YouTube"
                                href={video.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20 text-[#2463EB] hover:from-[#2463EB] hover:to-[#1E40AF] hover:text-white font-medium text-xs transition-all duration-300 group/btn"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Watch on YouTube</span>
                              </a>
                            </div>
                          </div>
                        )) : (
                          <div className="col-span-4 flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-dashed border-[#E5E7EB]">
                            <Loader2 className={`w-10 h-12 text-[#FF0000] mb-3 ${isLoading ? 'animate-spin' : ''}`} />
                            <h4 className="text-base font-semibold text-[#1F2937] mb-1">
                              {isLoading ? "Searching YouTube..." : "No Videos"}
                            </h4>
                            <p className="text-xs text-[#6B7280] text-center">
                              Finding relevant videos for your topic.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Infographic Detail Modal */}
        {selectedCard && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div
              className="w-full max-w-3xl max-h-[90vh] rounded-l-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
              style={{ backgroundColor: selectedCard.bg || '#F0F9FA' } as React.CSSProperties}
            >
              {/* Header Section */}
              <div className="relative p-8 pb-6">
                {/* Close Button */}
                <button
                  title="Close"
                  onClick={() => setSelectedCard(null)}
                  className="absolute top-6 right-6 z-10 w-10 h-10 rounded-xl bg-white/70 hover:bg-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
                >
                  <X className="w-5 h-5 text-[#374151] group-hover:text-[#1F2937]" />
                </button>

                {/* Title */}
                <h2 className="text-3xl font-bold text-[#1F2937] mb-4 pr-12">
                  {selectedCard.question || selectedCard.title || 'Detail'}
                </h2>

                {/* Short Description / Answer */}
                <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <p className="text-base text-[#374151] leading-relaxed">
                    {selectedCard.answer || selectedCard.description || ''}
                  </p>
                </div>
              </div>

              {/* Scrollable Content Section */}
              <div className="px-8 pb-8 max-h-[calc(90vh-280px)] overflow-y-auto scrollbar-hide">
                {/* Detailed Information */}
                {(selectedCard.detailedInfo || selectedCard.detailed_info || selectedCard.details) && (
                  <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 mb-5">
                    <h3 className="text-lg font-semibold text-[#1F2937] mb-3">
                      Detailed Information
                    </h3>
                    <p className="text-sm text-[#374151] leading-relaxed">
                      {selectedCard.detailedInfo || selectedCard.detailed_info || selectedCard.details}
                    </p>
                  </div>
                )}

                {/* Key Points */}
                {Array.isArray(selectedCard.keyPoints || selectedCard.key_points || selectedCard.points) && (
                  <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 mb-5">
                    <h3 className="text-lg font-semibold text-[#1F2937] mb-4">
                      Key Points
                    </h3>
                    <ul className="space-y-2.5">
                      {(selectedCard.keyPoints || selectedCard.key_points || selectedCard.points || []).map((point: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#39838E] mt-2 flex-shrink-0" />
                          <span className="text-sm text-[#374151] leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Examples */}
                {Array.isArray(selectedCard.examples) && selectedCard.examples.length > 0 && (
                  <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 mb-5">
                    <h3 className="text-lg font-semibold text-[#1F2937] mb-4">
                      Examples
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedCard.examples.map((example: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#39838E] mt-2 flex-shrink-0" />
                          <span className="text-sm text-[#374151] leading-relaxed">{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Applications */}
                {Array.isArray(selectedCard.applications) && selectedCard.applications.length > 0 && (
                  <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 mb-5">
                    <h3 className="text-lg font-semibold text-[#1F2937] mb-4">
                      Applications
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedCard.applications.map((app: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#39838E] mt-2 flex-shrink-0" />
                          <span className="text-sm text-[#374151] leading-relaxed">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags */}
                {Array.isArray(selectedCard.tags) && selectedCard.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedCard.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-full bg-white/60 text-sm font-medium text-[#39838E] border border-white/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Fallback: show all card data if no structured fields */}
                {!selectedCard.detailedInfo && !selectedCard.detailed_info && !selectedCard.details &&
                  !selectedCard.keyPoints && !selectedCard.key_points && !selectedCard.points &&
                  (!selectedCard.examples || !selectedCard.examples.length) && (
                    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
                      <h3 className="text-lg font-semibold text-[#1F2937] mb-3">Answer</h3>
                      <p className="text-sm text-[#374151] leading-relaxed">
                        {selectedCard.answer || selectedCard.description || 'No additional details available.'}
                      </p>
                    </div>
                  )}
              </div>
            </div>
          </div>
        )}
      </>
      );
}