import { useState } from "react";
import {
  Brain,
  ArrowRight,
  Target,
  Clock,
  Loader2,
  Search,
  FileText,
  Calendar,
} from "lucide-react";
import svgPaths from "../../imports/svg-ysefmg6xha";
import PracticeModeUI from "./PracticeModeUI";

export default function ExamBot() {
  const [currentView, setCurrentView] = useState<"search" | "loading" | "test-summary" | "questions">("search");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answeredQuestions, setAnsweredQuestions] = useState<
    Record<number, { answer: string; isCorrect: boolean }>
  >({});
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<number[]>([]);

  // Popular topics for suggestions
  const popularTopics = [
    "Mahatma Gandhi",
    "Jawaharlal Nehru",
    "Indian Constitution",
    "Green Revolution",
    "GST Implementation",
    "Digital India",
  ];

  // Mock questions data
  const mockQuestions = [
    {
      id: 1,
      question: "Which of the following is NOT a direct tax in India?",
      tags: ["Economics", "2024", "Easy"],
      options: [
        { id: "A", text: "Income Tax" },
        { id: "B", text: "Goods and Services Tax (GST)" },
        { id: "C", text: "Corporate Tax" },
        { id: "D", text: "Capital Gains Tax" },
      ],
      correctAnswer: "B",
      explanation:
        "GST is an indirect tax levied on the supply of goods and services. Direct taxes are paid directly to the government by the taxpayer, like Income Tax, Corporate Tax, and Capital Gains Tax.",
    },
    {
      id: 2,
      question: "The Battle of Plassey was fought in which year?",
      tags: ["History", "2023", "Easy"],
      options: [
        { id: "A", text: "1757" },
        { id: "B", text: "1764" },
        { id: "C", text: "1775" },
        { id: "D", text: "1799" },
      ],
      correctAnswer: "A",
      explanation:
        "The Battle of Plassey was fought on 23 June 1757 between the British East India Company and the Nawab of Bengal, Siraj-ud-Daulah. It marked the beginning of British colonial rule in India.",
    },
    {
      id: 3,
      question: "Which Article of the Indian Constitution deals with the Right to Equality?",
      tags: ["Indian Polity", "2024", "Medium"],
      options: [
        { id: "A", text: "Article 12-13" },
        { id: "B", text: "Article 14-18" },
        { id: "C", text: "Article 19-22" },
        { id: "D", text: "Article 23-24" },
      ],
      correctAnswer: "B",
      explanation:
        "Articles 14-18 of the Indian Constitution deal with the Right to Equality, which includes equality before law, prohibition of discrimination, equality of opportunity in public employment, abolition of untouchability, and abolition of titles.",
    },
    {
      id: 4,
      question: "The Tropic of Cancer passes through how many Indian states?",
      tags: ["Geography", "2023", "Medium"],
      options: [
        { id: "A", text: "6 states" },
        { id: "B", text: "7 states" },
        { id: "C", text: "8 states" },
        { id: "D", text: "9 states" },
      ],
      correctAnswer: "C",
      explanation:
        "The Tropic of Cancer passes through 8 Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.",
    },
    {
      id: 5,
      question: "ISRO's first Mars Orbiter Mission was named?",
      tags: ["Science & Technology", "2022", "Easy"],
      options: [
        { id: "A", text: "Chandrayaan-1" },
        { id: "B", text: "Mangalyaan" },
        { id: "C", text: "Gaganyaan" },
        { id: "D", text: "Aditya-L1" },
      ],
      correctAnswer: "B",
      explanation:
        "Mangalyaan (Mars Orbiter Mission) was India's first interplanetary mission launched by ISRO on November 5,2013. India became the first Asian nation to reach Mars orbit.",
    },
    {
      id: 6,
      question: "The Paris Agreement on Climate Change was adopted in which year?",
      tags: ["Environment", "2024", "Easy"],
      options: [
        { id: "A", text: "2014" },
        { id: "B", text: "2015" },
        { id: "C", text: "2016" },
        { id: "D", text: "2017" },
      ],
      correctAnswer: "B",
      explanation:
        "The Paris Agreement was adopted on 12 December 2015 at COP21 in Paris. It entered into force on 4 November 2016 and aims to limit global warming to well below 2°C, preferably to 1.5°C.",
    },
    {
      id: 7,
      question: "Who was the first woman Governor of an Indian state?",
      tags: ["Current Affairs", "2023", "Hard"],
      options: [
        { id: "A", text: "Sarojini Naidu" },
        { id: "B", text: "Vijaya Lakshmi Pandit" },
        { id: "C", text: "Sucheta Kripalani" },
        { id: "D", text: "Indira Gandhi" },
      ],
      correctAnswer: "A",
      explanation:
        "Sarojini Naidu was appointed as the Governor of Uttar Pradesh in 1947, becoming the first woman Governor of an Indian state. She served until her death in 1949.",
    },
    {
      id: 8,
      question: "What is the full form of NITI Aayog?",
      tags: ["Indian Polity", "2023", "Easy"],
      options: [
        { id: "A", text: "National Institution for Transforming India" },
        { id: "B", text: "National Integration and Training Institute" },
        { id: "C", text: "National Initiative for Technical Innovation" },
        { id: "D", text: "National Institute for Trade and Industry" },
      ],
      correctAnswer: "A",
      explanation:
        "NITI Aayog stands for National Institution for Transforming India. It was formed in 2015, replacing the Planning Commission, to serve as the apex public policy think tank of the Government of India.",
    },
    {
      id: 9,
      question: "The Himalayas are an example of which type of mountains?",
      tags: ["Geography", "2022", "Medium"],
      options: [
        { id: "A", text: "Volcanic Mountains" },
        { id: "B", text: "Fold Mountains" },
        { id: "C", text: "Block Mountains" },
        { id: "D", text: "Residual Mountains" },
      ],
      correctAnswer: "B",
      explanation:
        "The Himalayas are Fold Mountains formed by the collision of the Indian and Eurasian tectonic plates. This collision caused the earth's crust to fold and rise, creating the world's highest mountain range.",
    },
    {
      id: 10,
      question: "Which amendment to the Indian Constitution is known as the 'Mini Constitution'?",
      tags: ["Indian Polity", "2024", "Hard"],
      options: [
        { id: "A", text: "42nd Amendment" },
        { id: "B", text: "44th Amendment" },
        { id: "C", text: "52nd Amendment" },
        { id: "D", text: "73rd Amendment" },
      ],
      correctAnswer: "A",
      explanation:
        "The 42nd Amendment Act of 1976 is known as the 'Mini Constitution' because it brought about the most widespread changes to the Constitution. It added the words 'socialist', 'secular', and 'integrity' to the Preamble.",
    },
    {
      id: 11,
      question: "Project Tiger was launched in which year?",
      tags: ["Environment", "2023", "Medium"],
      options: [
        { id: "A", text: "1970" },
        { id: "B", text: "1973" },
        { id: "C", text: "1975" },
        { id: "D", text: "1978" },
      ],
      correctAnswer: "B",
      explanation:
        "Project Tiger was launched on April 1, 1973, by the Government of India to protect the Bengal Tiger. It is a wildlife conservation movement and is administered by the National Tiger Conservation Authority.",
    },
    {
      id: 12,
      question: "The concept of Five Year Plans in India was borrowed from which country?",
      tags: ["Economics", "2022", "Easy"],
      options: [
        { id: "A", text: "United States" },
        { id: "B", text: "United Kingdom" },
        { id: "C", text: "Soviet Union" },
        { id: "D", text: "France" },
      ],
      correctAnswer: "C",
      explanation:
        "The concept of Five Year Plans was borrowed from the Soviet Union. India's First Five Year Plan was launched in 1951 and the planning commission was established to formulate and execute these plans.",
    },
    {
      id: 13,
      question: "Which is the longest river in India?",
      tags: ["Geography", "2024", "Easy"],
      options: [
        { id: "A", text: "Yamuna" },
        { id: "B", text: "Brahmaputra" },
        { id: "C", text: "Ganga" },
        { id: "D", text: "Godavari" },
      ],
      correctAnswer: "C",
      explanation:
        "The Ganga (Ganges) is the longest river in India with a length of approximately 2,525 km. It originates from the Gangotri Glacier in Uttarakhand and flows through several states before emptying into the Bay of Bengal.",
    },
    {
      id: 14,
      question: "The Reserve Bank of India was nationalized in which year?",
      tags: ["Economics", "2023", "Medium"],
      options: [
        { id: "A", text: "1947" },
        { id: "B", text: "1949" },
        { id: "C", text: "1951" },
        { id: "D", text: "1955" },
      ],
      correctAnswer: "B",
      explanation:
        "The Reserve Bank of India was nationalized on January 1, 1949. Originally established in 1935 as a private shareholders' bank, it became the central bank of India after nationalization.",
    },
    {
      id: 15,
      question: "The Indian National Army (INA) was founded by?",
      tags: ["History", "2024", "Medium"],
      options: [
        { id: "A", text: "Subhas Chandra Bose" },
        { id: "B", text: "Mohan Singh" },
        { id: "C", text: "Rash Behari Bose" },
        { id: "D", text: "Shah Nawaz Khan" },
      ],
      correctAnswer: "B",
      explanation:
        "The Indian National Army (INA) was first formed by Mohan Singh in 1942. Later, Subhas Chandra Bose reorganized and led the INA from 1943 onwards in the fight against British colonial rule.",
    },
  ];

  const handleContinue = () => {
    if (selectedTopic) {
      setIsLoading(true);
      setCurrentView("loading");
      setTimeout(() => {
        setIsLoading(false);
        setCurrentView("test-summary");
      }, 2000);
    }
  };

  const handleStartPractice = () => {
    setIsLoading(true);
    setCurrentView("loading");
    setTimeout(() => {
      setIsLoading(false);
      setCurrentView("questions");
    }, 1500);
  };

  const handleBackToSearch = () => {
    setCurrentView("search");
    setSelectedTopic("");
    setCurrentQuestion(0);
    setAnsweredQuestions({});
    setBookmarkedQuestions([]);
    setSelectedAnswer(null);
  };

  const handleBackToSummary = () => {
    setCurrentView("test-summary");
    setCurrentQuestion(0);
    setAnsweredQuestions({});
    setBookmarkedQuestions([]);
    setSelectedAnswer(null);
  };

  // Loading State
  if (currentView === "loading") {
    return (
      <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#2463EB] animate-spin mx-auto mb-4" />
          <p className="text-lg font-semibold text-[#1F2937]">
            Generating Questions...
          </p>
          <p className="text-sm text-[#6B7280] mt-1">
            Creating 15 questions from the last 10 years
          </p>
        </div>
      </div>
    );
  }

  // Test Summary Page
  if (currentView === "test-summary") {
    return (
      <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-2xl">
            {/* Selected Topic Header */}
            <div className="text-center mb-8 animate-slideDown">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEF2FF] border border-[#2463EB]/20 mb-4">
                <Target className="w-4 h-4 text-[#2463EB]" />
                <span className="text-sm font-medium text-[#2463EB]">Selected Topic</span>
              </div>
              <h1 className="text-3xl font-semibold text-[#1F2937] mb-2">
                {selectedTopic}
              </h1>
              <p className="text-[#6B7280] text-base">
                Your personalized test is ready
              </p>
            </div>

            {/* Test Summary Card */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 mb-6 animate-slideUp">
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#2463EB]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1F2937]">
                    Generated Test
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Based on your selected topic
                  </p>
                </div>
              </div>

              {/* Test Info Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-[#F9FAFB] rounded-xl p-4 text-center">
                  <FileText className="w-5 h-5 text-[#2463EB] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1F2937] mb-1">15</p>
                  <p className="text-xs text-[#6B7280]">Questions</p>
                </div>
                <div className="bg-[#F9FAFB] rounded-xl p-4 text-center">
                  <Calendar className="w-5 h-5 text-[#2463EB] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1F2937] mb-1">10</p>
                  <p className="text-xs text-[#6B7280]">Years Coverage</p>
                </div>
                <div className="bg-[#F9FAFB] rounded-xl p-4 text-center">
                  <Clock className="w-5 h-5 text-[#2463EB] mx-auto mb-2" />
                  <p className="text-2xl font-bold text-[#1F2937] mb-1">25</p>
                  <p className="text-xs text-[#6B7280]">Minutes</p>
                </div>
              </div>

              {/* Start Practice Button */}
              <button
                onClick={handleStartPractice}
                title="Start Practice Test"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Practice
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Back Button */}
            <div className="text-center">
              <button
                onClick={handleBackToSearch}
                title="Choose Different Topic"
                className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] px-4 py-2.5 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p203476e0} stroke="#6B7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    <path d="M12.6667 8H3.33333" stroke="#6B7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                  <span className="text-sm font-medium text-[#6B7280]">Choose Different Topic</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Practice Mode UI
  if (currentView === "questions") {
    return (
      <PracticeModeUI
        mockQuestions={mockQuestions}
        currentQuestion={currentQuestion}
        setCurrentQuestion={setCurrentQuestion}
        answeredQuestions={answeredQuestions}
        setAnsweredQuestions={setAnsweredQuestions}
        selectedAnswer={selectedAnswer}
        setSelectedAnswer={setSelectedAnswer}
        bookmarkedQuestions={bookmarkedQuestions}
        setBookmarkedQuestions={setBookmarkedQuestions}
        onBackToSearch={handleBackToSummary}
      />
    );
  }

  // Search Page
  return (
    <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl">
          <div className="text-center">
            {/* Icon Box */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* Animated glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                  <Brain className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-semibold text-[#1F2937] mb-3">
              AI Exam Bot
            </h1>

            {/* Subtext */}
            <div className="max-w-2xl mx-auto mb-10">
              <p className="text-[#6B7280] text-base leading-relaxed">
                Search for any topic to generate 15 AI-powered questions from the last 10 years of exam papers
              </p>
            </div>

            {/* Search and Select Section */}
            <div className="max-w-2xl mx-auto">
              {/* Topic Input */}
              <div className="relative mb-6">
                <input
                  type="text"
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  placeholder="Search for a topic (e.g., Mahatma Gandhi, Nehru, Green Revolution...)"
                  className="w-full pl-12 pr-5 py-5 rounded-2xl bg-white border-2 border-[#E5E7EB] text-base text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all font-medium"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#6B7280]" />
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                title="Generate AI Questions"
                disabled={!selectedTopic || isLoading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-lg hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Questions
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Popular Topics */}
              <div className="mt-10">
                <p className="text-sm text-[#6B7280] mb-4 text-center">
                  Popular Topics:
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {popularTopics.map((topic) => (
                    <button
                      key={topic}
                      title={`Select Topic: ${topic}`}
                      onClick={() => setSelectedTopic(topic)}
                      className={`px-4 py-2 rounded-full border transition-all ${
                        selectedTopic === topic
                          ? "bg-[#2463EB] text-white border-[#2463EB]"
                          : "bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#2463EB] hover:text-[#2463EB] hover:bg-[#EEF2FF]"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}