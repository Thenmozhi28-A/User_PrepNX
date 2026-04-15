import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Mic, MicOff, Phone, Volume2, User } from "lucide-react";

export default function AIVoiceInterview() {
  const navigate = useNavigate();
  const [isMicOn, setIsMicOn] = useState(true);
  const [isAISpeaking, setIsAISpeaking] = useState(true);
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const [showEndConfirmation, setShowEndConfirmation] = useState(false);
  const [interviewDuration, setInterviewDuration] = useState(0);
  const [currentTranscript, setCurrentTranscript] = useState("");
  const [currentUserResponse, setCurrentUserResponse] = useState("");

  // Mock conversation transcript
  const mockAIQuestions = [
    "Hello! Welcome to your mock interview session. I'm your AI interviewer today. Let's begin. Tell me about yourself and why you aspire to join the civil services.",
    "That's interesting. Now, what is your opinion on the recent changes in agricultural policies in India?",
    "I see. How would you handle a situation where you disagree with your superior's decision in the administration?",
    "Good perspective. Let's discuss the role of technology in improving governance. What are your thoughts?",
  ];

  const mockUserResponses = [
    "Thank you for the opportunity. I'm deeply motivated to serve the nation and contribute to policy-making that creates lasting social impact. My educational background in public administration and my experience in grassroots development have prepared me well for this role.",
    "The recent agricultural reforms aim to modernize the sector and improve farmer income. While the intention is positive, implementation challenges need to be addressed through better stakeholder consultation and phased rollout to minimize disruption.",
    "I believe in constructive dialogue and presenting data-driven alternatives. If the disagreement persists, I would respect the hierarchy while documenting my concerns through proper channels, ensuring the decision is well-informed.",
    "Technology is transforming governance through e-governance platforms, improved service delivery, and data-driven decision making. However, we must ensure digital inclusion and address the digital divide to make these benefits accessible to all citizens.",
  ];

  const [conversationIndex, setConversationIndex] = useState(0);

  // Interview duration timer
  useEffect(() => {
    const interval = setInterval(() => {
      setInterviewDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate AI speaking and transitions
  useEffect(() => {
    setIsAISpeaking(true);
    setCurrentTranscript(mockAIQuestions[conversationIndex]);
    
    const speakingDuration = 4000 + Math.random() * 2000;
    const timer = setTimeout(() => {
      setIsAISpeaking(false);
    }, speakingDuration);

    return () => clearTimeout(timer);
  }, [conversationIndex]);

  // Auto-advance conversation (simulating user response)
  useEffect(() => {
    if (!isAISpeaking && isMicOn && conversationIndex < mockAIQuestions.length - 1) {
      // Simulate user speaking
      setIsUserSpeaking(true);
      setCurrentUserResponse(mockUserResponses[conversationIndex]);
      const userResponseTime = 8000 + Math.random() * 4000;
      
      const timer = setTimeout(() => {
        setIsUserSpeaking(false);
        // Move to next question
        setTimeout(() => {
          setConversationIndex((prev) => Math.min(prev + 1, mockAIQuestions.length - 1));
        }, 1000);
      }, userResponseTime);

      return () => clearTimeout(timer);
    }
  }, [isAISpeaking, isMicOn, conversationIndex]);

  const handleMicToggle = () => {
    setIsMicOn(!isMicOn);
    if (isMicOn) {
      setIsUserSpeaking(false);
    }
  };

  const handleEndInterview = () => {
    setShowEndConfirmation(true);
  };

  const confirmEndInterview = () => {
    navigate("/dashboard");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="h-screen w-screen bg-[#0F172A] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-[#1E293B] border-b border-[#334155]">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="text-xl font-bold">
            <span className="bg-gradient-to-r from-[#2463EB] to-[#1E40AF] bg-clip-text text-transparent">
              Prep
            </span>
            <span className="text-white">NX</span>
          </div>
          <div className="h-4 w-px bg-[#475569]"></div>
          <span className="text-sm font-medium text-[#94A3B8]">Mock Interview Session</span>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] border border-[#334155]">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-sm font-mono text-[#E2E8F0]">{formatTime(interviewDuration)}</span>
        </div>
      </div>

      {/* Main Interview Area - Split Layout */}
      <div className="flex-1 flex">
        {/* AI Interviewer Side */}
        <div className="flex-1 bg-gradient-to-br from-[#1E293B] to-[#0F172A] flex flex-col items-center justify-center p-8 border-r border-[#334155]">
          {/* AI Avatar */}
          <div className="relative mb-6">
            {/* Speaking animation rings */}
            {isAISpeaking && (
              <>
                <div className="absolute inset-0 rounded-full bg-[#2463EB] opacity-20 animate-ping" style={{ animationDuration: '2s' }}></div>
                <div className="absolute -inset-4 rounded-full bg-[#2463EB] opacity-10 animate-pulse" style={{ animationDuration: '2s' }}></div>
              </>
            )}
            
            {/* Avatar Circle */}
            <div className={`relative w-40 h-40 rounded-full bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center transition-all duration-300 ${
              isAISpeaking ? "scale-110 shadow-2xl shadow-blue-500/50" : "scale-100"
            }`}>
              <Volume2 className="w-20 h-20 text-white" />
            </div>
          </div>

          {/* AI Name */}
          <h3 className="text-xl font-semibold text-white mb-2">AI Interviewer</h3>
          
          {/* Status */}
          <div className="flex items-center gap-2 mb-8">
            <div className={`w-2 h-2 rounded-full ${isAISpeaking ? "bg-green-400 animate-pulse" : "bg-[#475569]"}`}></div>
            <span className="text-sm text-[#94A3B8]">
              {isAISpeaking ? "Speaking..." : "Listening"}
            </span>
          </div>

          {/* Live Question Badge */}
          {isAISpeaking && (
            <div className="mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2463EB]/20 border border-[#2463EB]/30">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2463EB] animate-pulse"></div>
                <span className="text-xs font-medium text-[#2463EB]">Live Question</span>
              </div>
            </div>
          )}

          {/* Live Transcript Box */}
          {isAISpeaking && (
            <div className="w-full max-w-xl bg-[#0F172A]/80 backdrop-blur-sm rounded-2xl border border-[#334155] p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#2463EB] mt-2 animate-pulse"></div>
                <p className="text-[#E2E8F0] leading-relaxed">
                  {currentTranscript}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* User Side */}
        <div className="flex-1 bg-gradient-to-br from-[#0F172A] to-[#020617] flex flex-col items-center justify-center p-8">
          {/* User Avatar */}
          <div className="relative mb-6">
            {/* Speaking animation rings */}
            {isUserSpeaking && isMicOn && (
              <>
                <div className="absolute inset-0 rounded-full bg-green-500 opacity-20 animate-ping" style={{ animationDuration: '2s' }}></div>
                <div className="absolute -inset-4 rounded-full bg-green-500 opacity-10 animate-pulse" style={{ animationDuration: '2s' }}></div>
              </>
            )}
            
            {/* Avatar Circle */}
            <div className={`relative w-40 h-40 rounded-full bg-gradient-to-br from-[#64748B] to-[#475569] flex items-center justify-center transition-all duration-300 ${
              isUserSpeaking && isMicOn ? "scale-110 shadow-2xl shadow-green-500/50" : "scale-100"
            } ${!isMicOn ? "opacity-50" : ""}`}>
              <User className="w-20 h-20 text-white" />
            </div>

            {/* Muted indicator */}
            {!isMicOn && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-500 flex items-center gap-1.5">
                <MicOff className="w-3 h-3 text-white" />
                <span className="text-xs font-medium text-white">Muted</span>
              </div>
            )}
          </div>

          {/* User Label */}
          <h3 className="text-xl font-semibold text-white mb-2">You</h3>
          
          {/* Status */}
          <div className="flex items-center gap-2 mb-8">
            <div className={`w-2 h-2 rounded-full ${isUserSpeaking && isMicOn ? "bg-green-400 animate-pulse" : "bg-[#475569]"}`}></div>
            <span className="text-sm text-[#94A3B8]">
              {!isMicOn ? "Microphone off" : isUserSpeaking ? "Speaking..." : "Ready to speak"}
            </span>
          </div>

          {/* User Response Card */}
          {isUserSpeaking && isMicOn && currentUserResponse && (
            <div className="w-full max-w-xl bg-[#0F172A]/80 backdrop-blur-sm rounded-2xl border border-green-500/30 p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 mt-2 animate-pulse"></div>
                <p className="text-[#E2E8F0] leading-relaxed">
                  {currentUserResponse}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="bg-[#1E293B] border-t border-[#334155] px-8 py-3">
        <div className="flex items-center justify-center gap-6">
          {/* Microphone Toggle */}
          <button
            onClick={handleMicToggle}
            className={`w-12 h-12 rounded-full transition-all duration-300 flex items-center justify-center ${
              isMicOn
                ? "bg-[#475569] hover:bg-[#64748B]"
                : "bg-red-500 hover:bg-red-600"
            }`}
            title={isMicOn ? "Mute microphone" : "Unmute microphone"}
          >
            {isMicOn ? (
              <Mic className="w-5 h-5 text-white" />
            ) : (
              <MicOff className="w-5 h-5 text-white" />
            )}
          </button>

          {/* End Interview Button */}
          <button
            onClick={handleEndInterview}
            className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 transition-all duration-300 flex items-center justify-center shadow-lg shadow-red-500/30"
            title="End interview"
          >
            <Phone className="w-5 h-5 text-white transform rotate-135" />
          </button>
        </div>

        {/* Helper Text */}
        <div className="text-center mt-3">
          <p className="text-sm text-[#64748B]">
            {!isMicOn 
              ? "Your microphone is muted. Click to unmute and continue."
              : isAISpeaking 
              ? "The AI interviewer is asking a question..."
              : "Share your thoughts and answer the question"}
          </p>
        </div>
      </div>

      {/* End Interview Confirmation Modal */}
      {showEndConfirmation && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-[#1E293B] rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border border-[#334155]">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                <Phone className="w-8 h-8 text-red-500 transform rotate-135" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white text-center mb-3">
              End Interview Session?
            </h3>
            <p className="text-[#94A3B8] text-center mb-8">
              Are you sure you want to end this mock interview? Your session data will be saved for review.
            </p>
            <div className="flex gap-3">
              <button
                title="Continue Interview"
                onClick={() => setShowEndConfirmation(false)}
                className="flex-1 px-6 py-3 rounded-xl bg-[#0F172A] border border-[#334155] text-[#E2E8F0] font-semibold hover:bg-[#1E293B] transition-all"
              >
                Continue
              </button>
              <button
                title="Confirm End Interview"
                onClick={confirmEndInterview}
                className="flex-1 px-6 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-all"
              >
                End Interview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}