import { useRouteError, useNavigate } from 'react-router';

export default function ErrorBoundary() {
  const error = useRouteError() as any;
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-semibold">P</span>
          </div>
          <h1 className="text-4xl font-semibold text-[#1F2937] mb-2">
            <span className="bg-gradient-to-r from-[#2463EB] to-[#1E40AF] bg-clip-text text-transparent">Prep</span>
            <span className="text-[#1F2937]">NX</span>
          </h1>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-[#1F2937] mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-[#6B7280] text-base mb-4">
            {error?.statusText || error?.message || 'An unexpected error occurred'}
          </p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="px-8 py-3.5 rounded-lg bg-[#39838E] text-white font-medium hover:bg-[#2A646D] transition-all"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}
