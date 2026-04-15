import { useState, useRef } from "react";
import { Upload, FileText, Image, FolderArchive, X, CheckCircle2, AlertCircle, Sparkles, Loader2, ExternalLink, TrendingUp, Award, Target, Lightbulb, FileSearch, RotateCcw } from "lucide-react";

export default function AnswerEvaluation() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [totalMarks, setTotalMarks] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock evaluation results
  const evaluationResults = {
    scoredMarks: 7,
    totalMarks: 10,
    grade: "B",
    percentage: 70,
    detailedScores: {
      contentAccuracy: 8,
      structure: 7,
      relevance: 6,
    },
    strengths: [
      "The writing is clearly plotted and uses a mix of color palettes.",
      "The text is clear and legible.",
      "Good understanding of core concepts demonstrated.",
    ],
    improvements: [
      "The information is an image, not a handwritten answer to a question.",
      "There is no content to evaluate for accuracy, structure, or relevance in the context of an exam answer.",
      "Answer could be more comprehensive with additional examples.",
    ],
    detailedFeedback: `The submission is an image that appears to be a graphic design for Women's Day. It contains text such as "Happy Women's Day: She Beliefs and 'Celebrating the Strength, Beauty & Grace of Women'. However, it does not convey any handwritten answer to an exam question. Therefore, it cannot be evaluated for content accuracy, structure, or relevance, nor to a question or subject. The image itself is relevant to a specific celebration, commemorating women's contributions. The content design is festive and celebratory.`,
    extractedText: `HAPPY WOMEN'S DAY SHE BELIEFS | Celebrating the Strength, Beauty & Grace of Women`,
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "application/pdf",
      "application/zip",
      "application/x-zip-compressed",
    ];

    if (validTypes.includes(file.type)) {
      setIsUploading(true);
      setTimeout(() => {
        setUploadedFile(file);
        setIsUploading(false);
      }, 800);
    } else {
      alert("Please upload a valid file format (JPG, PNG, PDF, ZIP)");
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getFileIcon = () => {
    if (!uploadedFile) return null;

    if (uploadedFile.type.startsWith("image/")) {
      return <Image className="w-6 h-6 text-[#2463EB]" />;
    } else if (uploadedFile.type === "application/pdf") {
      return <FileText className="w-6 h-6 text-[#EF4444]" />;
    } else if (
      uploadedFile.type === "application/zip" ||
      uploadedFile.type === "application/x-zip-compressed"
    ) {
      return <FolderArchive className="w-6 h-6 text-[#F59E0B]" />;
    }
    return <FileText className="w-6 h-6 text-[#6B7280]" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const handleEvaluate = () => {
    if (!uploadedFile || !totalMarks) {
      alert("Please upload a file and enter total marks");
      return;
    }
    
    setIsEvaluating(true);
    
    // Simulate AI evaluation
    setTimeout(() => {
      setIsEvaluating(false);
      setShowResults(true);
    }, 2500);
  };

  const handleEvaluateAnother = () => {
    setShowResults(false);
    setUploadedFile(null);
    setTotalMarks("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };



  const getScoreColor = (score: number, total: number = 10) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return "bg-[#10B981]";
    if (percentage >= 60) return "bg-[#3B82F6]";
    if (percentage >= 40) return "bg-[#F59E0B]";
    return "bg-[#EF4444]";
  };

  return (
    <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden">
      {/* Hide scrollbar CSS */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Scrollable Content - Hide Scrollbar */}
      <div className="h-full overflow-y-auto px-6 py-8 hide-scrollbar">
        {/* Centered Content */}
        <div className={`mx-auto ${showResults ? "max-w-7xl" : "max-w-3xl"}`}>
          {/* Header */}
          {!showResults && (
            <div className="mb-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  {/* Animated glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                  <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>
              <h1 className="text-3xl font-semibold text-[#1F2937] mb-3">Answer Evaluation</h1>
              <p className="text-[#6B7280] text-base leading-relaxed max-w-xl mx-auto">
                Upload your handwritten answers for AI-powered evaluation and get detailed feedback with marks
              </p>
            </div>
          )}

          {!showResults ? (
            /* Upload Form Card */
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8">
              {/* Upload Section */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-3">
                  Upload Answer Sheet <span className="text-[#EF4444]">*</span>
                </label>

                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-xl transition-all cursor-pointer ${
                    isDragging
                      ? "border-[#2463EB] bg-[#EEF2FF]"
                      : "border-[#D1D5DB] hover:border-[#2463EB] hover:bg-[#F9FAFB]"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileInputChange}
                    accept=".jpg,.jpeg,.png,.pdf,.zip"
                    title="Upload Answer Sheet"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="py-12 px-6 text-center">
                    {isUploading ? (
                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center mb-3 animate-pulse">
                          <Upload className="w-7 h-7 text-white" />
                        </div>
                        <p className="text-[#2463EB] font-semibold text-sm">Uploading file...</p>
                      </div>
                    ) : (
                      <>
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] flex items-center justify-center mx-auto mb-3">
                          <Upload className="w-7 h-7 text-[#2463EB]" />
                        </div>
                        <h3 className="text-base font-semibold text-[#1F2937] mb-1">
                          Drop your answer sheet here
                        </h3>
                        <p className="text-sm text-[#6B7280] mb-3">
                          or click to browse from your device
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#9CA3AF]">
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F4F6]">
                            <Image className="w-3.5 h-3.5" />
                            <span>JPG, PNG</span>
                          </div>
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F4F6]">
                            <FileText className="w-3.5 h-3.5" />
                            <span>PDF</span>
                          </div>
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F4F6]">
                            <FolderArchive className="w-3.5 h-3.5" />
                            <span>ZIP</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Uploaded File Display - Small Card Below Upload Box */}
              {uploadedFile && (
                <div className="mb-6">
                  <div className="border border-[#E5E7EB] bg-[#F9FAFB] rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-[#E5E7EB]">
                        {getFileIcon()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#1F2937] truncate">
                          {uploadedFile.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-xs text-[#6B7280]">
                            {formatFileSize(uploadedFile.size)}
                          </p>
                          <div className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                            <span className="text-xs font-medium text-[#10B981]">Uploaded</span>
                          </div>
                        </div>
                      </div>
                      <button
                        title="Remove file"
                        onClick={removeFile}
                        className="flex-shrink-0 w-8 h-8 rounded-lg bg-white hover:bg-[#FEE2E2] flex items-center justify-center transition-all group border border-[#E5E7EB]"
                      >
                        <X className="w-4 h-4 text-[#6B7280] group-hover:text-[#EF4444]" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Total Marks Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-3">
                  Total Marks <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(e.target.value)}
                    placeholder="Enter total marks (e.g., 50, 100)"
                    title="Enter Maximum Marks"
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-4 focus:ring-[#2463EB]/10 transition-all"
                  />
                </div>
                <p className="text-xs text-[#6B7280] mt-2 flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>Enter the maximum marks for this answer sheet (e.g., 50 marks, 100 marks)</span>
                </p>
              </div>

              {/* Information Box */}
              <div className="mb-6 bg-[#EEF2FF] border border-[#DBEAFE] rounded-xl p-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-lg bg-[#2463EB] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1F2937] mb-1">
                      How it works
                    </h4>
                    <ul className="text-xs text-[#6B7280] space-y-1.5">
                      <li className="flex items-start gap-2">
                        <span className="text-[#2463EB] font-bold mt-0.5">•</span>
                        <span>Upload your handwritten answer sheet in supported formats</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#2463EB] font-bold mt-0.5">•</span>
                        <span>Our AI will analyze your answers for content, structure, and accuracy</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#2463EB] font-bold mt-0.5">•</span>
                        <span>Get detailed feedback with marks and suggestions for improvement</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Evaluate Button */}
              <button
                onClick={handleEvaluate}
                disabled={!uploadedFile || !totalMarks || isEvaluating}
                title="Start Answer Evaluation"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Evaluating Answer...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Evaluate Answer
                  </>
                )}
              </button>
            </div>
          ) : (
            /* Results View - 4:8 Grid Layout */
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Left Side - 4 columns */}
                <div className="col-span-4 space-y-6">
                  {/* File Preview */}
                  <div>
                    <h3 className="text-sm font-semibold text-[#1F2937] mb-3">Uploaded File</h3>
                    <div className="border-2 border-[#E5E7EB] rounded-xl overflow-hidden">
                      {uploadedFile && uploadedFile.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(uploadedFile)}
                          alt="Answer preview"
                          className="w-full h-48 object-cover"
                        />
                      ) : (
                        <div className="w-full h-48 bg-[#F9FAFB] flex items-center justify-center">
                          <div className="text-center">
                            <FileText className="w-12 h-12 text-[#9CA3AF] mx-auto mb-2" />
                            <p className="text-xs text-[#6B7280]">Preview not available</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* File Info */}
                  <div className="border border-[#E5E7EB] bg-[#F9FAFB] rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-[#E5E7EB]">
                        {getFileIcon()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#1F2937] truncate">
                          {uploadedFile?.name}
                        </h4>
                        <p className="text-xs text-[#6B7280]">
                          {uploadedFile && formatFileSize(uploadedFile.size)}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E5E7EB]">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">Total Marks:</span>
                        <span className="font-semibold text-[#1F2937]">{totalMarks}</span>
                      </div>
                    </div>
                  </div>

                  {/* Score Card */}
                  <div className="bg-gradient-to-br from-[#2463EB] to-[#1E40AF] rounded-xl p-6 text-white">
                    <div className="text-center">
                      <div className="mb-2">
                        <Award className="w-8 h-8 mx-auto mb-2 opacity-90" />
                      </div>
                      <h3 className="text-sm font-medium opacity-90 mb-2">Your Score</h3>
                      <div className="text-4xl font-bold mb-1">
                        {evaluationResults.scoredMarks}/{evaluationResults.totalMarks}
                      </div>
                      <div className={`inline-block px-3 py-1 rounded-lg bg-white/20 text-sm font-semibold`}>
                        Grade: {evaluationResults.grade} ({evaluationResults.percentage}%)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - 8 columns */}
                <div className="col-span-8 space-y-6">
                  {/* Header with Download Result */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-[#1F2937] mb-1">Evaluation Results</h2>
                      <p className="text-sm text-[#6B7280]">
                        AI-powered comprehensive analysis of your answer
                      </p>
                    </div>
                    <button 
                      title="Download Evaluation Result"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#1F2937] text-sm font-medium transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Download Result
                    </button>
                  </div>

                  {/* Detailed Scores */}
                  <div className="border border-[#E5E7EB] rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-[#2463EB]" />
                      </div>
                      <h3 className="text-base font-semibold text-[#1F2937]">Detailed Scores</h3>
                    </div>
                    <div className="space-y-3">
                      {Object.entries(evaluationResults.detailedScores).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm text-[#6B7280] capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                            <span className="text-sm font-semibold text-[#1F2937]">{value}/10</span>
                          </div>
                          <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                            <div
                              className={`h-full ${getScoreColor(value)} rounded-full transition-all`}
                              style={{ width: `${(value / 10) * 100}%` } as React.CSSProperties}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strengths */}
                  <div className="border border-[#E5E7EB] rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0] flex items-center justify-center">
                        <Award className="w-4 h-4 text-[#10B981]" />
                      </div>
                      <h3 className="text-base font-semibold text-[#1F2937]">Strengths</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {evaluationResults.strengths.map((strength, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#D1FAE5] flex items-center justify-center mt-0.5">
                            <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                          </div>
                          <span className="text-sm text-[#374151] leading-relaxed">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Areas for Improvement */}
                  <div className="border border-[#E5E7EB] rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] flex items-center justify-center">
                        <Target className="w-4 h-4 text-[#F59E0B]" />
                      </div>
                      <h3 className="text-base font-semibold text-[#1F2937]">Areas for Improvement</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {evaluationResults.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FEF3C7] flex items-center justify-center mt-0.5">
                            <AlertCircle className="w-3 h-3 text-[#F59E0B]" />
                          </div>
                          <span className="text-sm text-[#374151] leading-relaxed">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Detailed Feedback */}
                  <div className="border border-[#E5E7EB] rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] flex items-center justify-center">
                        <Lightbulb className="w-4 h-4 text-[#3B82F6]" />
                      </div>
                      <h3 className="text-base font-semibold text-[#1F2937]">Detailed Feedback</h3>
                    </div>
                    <p className="text-sm text-[#374151] leading-relaxed">
                      {evaluationResults.detailedFeedback}
                    </p>
                  </div>

                  {/* Extracted Text */}
                  <div className="border border-[#E5E7EB] rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F3E8FF] to-[#E9D5FF] flex items-center justify-center">
                        <FileSearch className="w-4 h-4 text-[#A855F7]" />
                      </div>
                      <h3 className="text-base font-semibold text-[#1F2937]">Extracted Text</h3>
                    </div>
                    <div className="bg-[#F9FAFB] rounded-lg p-4 border border-[#E5E7EB]">
                      <p className="text-sm text-[#374151] font-mono leading-relaxed">
                        {evaluationResults.extractedText}
                      </p>
                    </div>
                  </div>

                  {/* Evaluate Another Answer Button */}
                  <button
                    title="Evaluate Another Answer"
                    onClick={handleEvaluateAnother}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Evaluate Another Answer
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}