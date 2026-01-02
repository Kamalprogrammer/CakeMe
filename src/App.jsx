import Experience from './components/canvas/Experience';
import Configurator from './components/ui/Configurator';
import { useCakeStore } from './store/useCakeStore';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import Confetti from 'react-confetti';
// Actually I don't have react-use installed, let's use a simpler approach or just let it auto-detect if possible.
// React Confetti uses window size by default if not provided, but explicit is better.
// Let's just import Confetti and standard hooks if needed.
import { useState, useEffect } from 'react';

function App() {
  const { currentStep, nextStep, prevStep } = useCakeStore();
  // Simple window size hook
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { width, height } = windowSize;

  return (
    <div className="w-full h-screen bg-gradient-to-br from-pink-50 to-blue-50 relative overflow-hidden">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Experience />
      </div>

      {/* Confetti */}
      {currentStep === 2 && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6">
        {/* Header */}
        <header className="flex justify-between items-center pointer-events-auto">
          <h1 className="text-3xl font-bold text-pink-600 tracking-tighter">Cake<span className="text-gray-700">Me</span></h1>
          <div className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-600">
            Step {currentStep + 1} / 3
          </div>
        </header>

        {/* Main Controls */}
        <main className="flex-1 flex items-center justify-end md:pr-10">
          <div className="w-full max-w-md">
            <Configurator />
          </div>
        </main>

        {/* Navigation Footer */}
        <footer className="flex justify-between items-center max-w-4xl mx-auto w-full pointer-events-auto pb-4">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${currentStep === 0
              ? 'opacity-0 cursor-default'
              : 'bg-white text-gray-700 shadow-md hover:bg-gray-50'
              }`}
          >
            <ChevronLeft size={20} /> Back
          </button>

          <button
            onClick={nextStep}
            disabled={currentStep === 2}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold shadow-lg transition-all ${currentStep === 2
              ? 'bg-green-500 text-white hover:bg-green-600' // Placeholder for "Order" state logic
              : 'bg-pink-600 text-white hover:bg-pink-700'
              }`}
          >
            {currentStep === 2 ? 'Finish' : 'Next'} <ChevronRight size={20} />
          </button>
        </footer>
      </div>
    </div>
  );
}

export default App;
