import { useState, useEffect } from 'react';
import { Brain, Target, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { motion } from 'motion/react';

export default function RightSide() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "UPSC CSE 2024 Qualifier",
      text: "PrepNX's AI tutor helped me understand complex topics with personalized guidance and structured approach.",
      image: "https://images.unsplash.com/photo-1618245472177-2a74ad3b994a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMHN0dWRlbnQlMjBjb25maWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA5ODkxNzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Rahul Kumar",
      role: "IAS Aspirant",
      text: "The mock tests are incredibly realistic and the performance analytics helped me identify my weak areas quickly.",
      image: "https://images.unsplash.com/photo-1675268919487-33bc3c4c0892?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMHN0dWRlbnQlMjBjb25maWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA5ODkxNzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Ananya Reddy",
      role: "UPSC Prelims Cleared",
      text: "PrepNX transformed my study routine with AI-powered guidance available 24/7 like a personal mentor.",
      image: "https://images.unsplash.com/photo-1750008559378-3f4b60a6b81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMHN0dWRlbnQlMjBjb25maWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA5ODkxNzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Tutor",
      description: "Instant explanations with personalized guidance."
    },
    {
      icon: Target,
      title: "Smart Mock Tests",
      description: "Practice with real exam-level questions."
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Track progress with detailed insights."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
      className="w-1/2 bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#DBEAFE] flex items-center justify-center px-12 py-12 relative overflow-hidden"
    >
      {/* Educational Floating Elements */}
      <div className="absolute top-20 left-12 text-[#2463EB] opacity-10 text-5xl font-bold animate-float-slow">?</div>
      <div className="absolute top-48 right-16 text-[#1E40AF] opacity-10 text-4xl font-bold animate-float-medium [animation-delay:2s]">?</div>
      <div className="absolute bottom-32 left-24 text-[#2463EB] opacity-10 text-3xl font-bold animate-float-fast [animation-delay:4s]">?</div>
      
      <div className="absolute top-32 right-32 text-[#2463EB] opacity-8 text-sm font-medium animate-float-slow [animation-delay:1s]">AI</div>
      <div className="absolute top-64 left-20 text-[#1E40AF] opacity-8 text-xs animate-float-medium [animation-delay:3s]">UPSC</div>
      <div className="absolute bottom-48 right-20 text-[#2463EB] opacity-8 text-sm animate-float-fast [animation-delay:5s]">IAS</div>
      <div className="absolute top-44 left-52 text-[#1E40AF] opacity-7 text-xs animate-float-slow [animation-delay:2.5s]">CSE</div>
      <div className="absolute bottom-36 right-44 text-[#2463EB] opacity-7 text-sm animate-float-medium [animation-delay:3.8s]">Prelims</div>
      <div className="absolute top-52 right-52 text-[#1E40AF] opacity-8 text-xs animate-float-fast [animation-delay:1.8s]">Mains</div>
      <div className="absolute bottom-44 left-36 text-[#2463EB] opacity-7 text-xs animate-float-slow [animation-delay:4.2s]">Essay</div>
      <div className="absolute top-36 right-60 text-[#1E40AF] opacity-6 text-xs animate-float-medium [animation-delay:5.2s]">CSAT</div>
      <div className="absolute bottom-52 right-36 text-[#2463EB] opacity-7 text-sm animate-float-fast [animation-delay:2.8s]">Mock</div>
      <div className="absolute top-60 left-44 text-[#1E40AF] opacity-6 text-xs animate-float-slow [animation-delay:3.2s]">GS</div>
      
      <div className="absolute top-40 left-32 opacity-6 animate-float-slow [animation-delay:1.5s]">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#2463EB]">
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <line x1="8" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="1.5"/>
          <line x1="8" y1="14" x2="16" y2="14" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </div>
      
      <div className="absolute bottom-40 right-28 opacity-6 animate-float-medium [animation-delay:3.5s]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#1E40AF]">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
      </div>
      
      <div className="absolute top-56 right-40 opacity-7 animate-float-fast [animation-delay:2.5s]">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" className="text-[#2463EB]">
          <path d="M9 21H15M12 3C8.68629 3 6 5.68629 6 9C6 11.5 7 13.5 9 15V19H15V15C17 13.5 18 11.5 18 9C18 5.68629 15.3137 3 12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      
      <div className="absolute bottom-56 left-40 opacity-7 animate-float-medium [animation-delay:4.5s]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#1E40AF]">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="12" cy="12" r="2" fill="currentColor"/>
        </svg>
      </div>
      
      <div className="absolute top-72 left-16 opacity-6 animate-float-slow [animation-delay:5.5s]">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#2463EB]">
          <path d="M12 15L9 20L10.5 15L12 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M12 15L15 20L13.5 15L12 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </div>
      
      <div className="absolute top-28 right-24 opacity-6 animate-float-slow [animation-delay:3.2s]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-[#1E40AF]">
          <path d="M12 20H21M16.5 3.5C17.8807 2.11929 20.1193 2.11929 21.5 3.5C22.8807 4.88071 22.8807 7.11929 21.5 8.5L8 22H3V17L16.5 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      
      <div className="absolute bottom-28 left-56 opacity-6 animate-float-medium [animation-delay:4.8s]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-[#2463EB]">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      
      <div className="absolute top-24 right-48 w-1.5 h-1.5 rounded-full bg-[#2463EB] opacity-20 animate-pulse [animation-delay:1s]"/>
      <div className="absolute top-36 right-20 w-1 h-1 rounded-full bg-[#1E40AF] opacity-20 animate-pulse [animation-delay:2.5s]"/>
      <div className="absolute bottom-24 left-48 w-2 h-2 rounded-full bg-[#2463EB] opacity-20 animate-pulse [animation-delay:3.5s]"/>
      <div className="absolute bottom-64 right-32 w-1.5 h-1.5 rounded-full bg-[#1E40AF] opacity-20 animate-pulse [animation-delay:4.5s]"/>
      <div className="absolute top-80 left-28 w-1 h-1 rounded-full bg-[#2463EB] opacity-20 animate-pulse [animation-delay:1.5s]"/>
      <div className="absolute top-96 right-56 w-1.5 h-1.5 rounded-full bg-[#1E40AF] opacity-20 animate-pulse [animation-delay:2.8s]"/>
      <div className="absolute bottom-72 left-60 w-1 h-1 rounded-full bg-[#2463EB] opacity-20 animate-pulse [animation-delay:3.8s]"/>

      <div className="w-full max-w-[640px] relative z-10">
        <div className="mb-10 animate-fade-in text-center">
          <h2 className="text-[2.25rem] font-semibold text-[#1F2937] mb-4 leading-tight whitespace-nowrap">
            India&#39;s Smart UPSC Learning Platform
          </h2>
          <p className="text-[#4B5563] text-lg leading-relaxed">
            Structured syllabus navigation, AI tutoring, mock tests, and performance tracking — all in one focused ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const iconBgs = [
              'bg-[#EEF2FF]',
              'bg-[#E0E7FF]',
              'bg-[#DBEAFE]'
            ];
            const delays = ['[animation-delay:0ms]', '[animation-delay:150ms]', '[animation-delay:300ms]'];
            return (
              <div
                key={index}
                className={`bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50 hover:bg-white hover:scale-105 transition-all duration-300 cursor-pointer animate-slide-up text-center group ${delays[index]}`}
              >
                <div className={`w-14 h-14 rounded-xl ${iconBgs[index]} flex items-center justify-center mb-4 mx-auto transition-transform duration-500 group-hover:rotate-[360deg]`}>
                  <Icon className="w-7 h-7 text-[#2463EB]" />
                </div>
                <h3 className="text-sm font-semibold text-[#1F2937] mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-[#6B7280] leading-snug">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-white/60 animate-fade-in [animation-delay:600ms]">
          <div className="flex gap-6 items-start">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-4 ring-white/50">
              <ImageWithFallback
                key={`testimonial-img-${currentTestimonial}`}
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-full h-full object-cover animate-fade-in"
              />
            </div>
            <div key={`testimonial-content-${currentTestimonial}`} className="flex-1 animate-fade-in">
              <h4 className="text-lg font-semibold text-[#1F2937] mb-1">
                {testimonials[currentTestimonial].name}
              </h4>
              <p className="text-sm text-[#2463EB] mb-3 font-medium">
                {testimonials[currentTestimonial].role}
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                &quot;{testimonials[currentTestimonial].text}&quot;
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-2.5 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                title={`Go to testimonial ${index + 1}`}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-[#2463EB] w-8'
                    : 'bg-[#D1D5DB] w-2 hover:bg-[#9CA3AF]'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-8 animate-fade-in [animation-delay:800ms]">
          <div className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-white/50">
            <p className="text-xs text-[#6B7280]">
              <span className="font-semibold text-[#2463EB] text-lg">15K+</span> Students
            </p>
          </div>
          <div className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-white/50">
            <p className="text-xs text-[#6B7280]">
              <span className="font-semibold text-[#2463EB] text-lg">500+</span> Qualified
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
