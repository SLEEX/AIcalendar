import { useState, useEffect, useRef } from 'react';
import { format, addDays } from 'date-fns';
import { CalendarView } from './components/CalendarView';
import { ContentCard } from './components/ContentCard';
import { SettingsModal } from './components/SettingsModal';
import { GalleryView } from './components/GalleryView';
import { getDailyContent, saveDailyContent, getSettings } from './lib/storage';
import { generateContent } from './lib/api';
import type { DailyContent } from './lib/types';
import { ChevronRight } from 'lucide-react';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [content, setContent] = useState<DailyContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Ref for the horizontal scroll container (Right Pane)
  const rightPaneRef = useRef<HTMLDivElement>(null);

  // Use ref to track current selected date for async callbacks
  const selectedDateRef = useRef(selectedDate);
  useEffect(() => {
    selectedDateRef.current = selectedDate;
  }, [selectedDate]);

  // Load content for selected date
  useEffect(() => {
    const dateKey = format(selectedDate, 'yyyy-MM-dd');
    const cached = getDailyContent(dateKey);
    
    if (cached) {
      setContent(cached);
    } else {
      setContent(null);
      // Auto-generate if it's today and missing
      const todayKey = format(new Date(), 'yyyy-MM-dd');
      if (dateKey === todayKey) {
        generateForDate(new Date());
      }
    }
    
  }, [selectedDate]);

  // Pre-generate logic (T-1)
  useEffect(() => {
    const checkPreGeneration = async () => {
      const tomorrow = addDays(new Date(), 1);
      const tomorrowKey = format(tomorrow, 'yyyy-MM-dd');
      const cached = getDailyContent(tomorrowKey);
      
      if (!cached) {
        console.log("Pre-generating for tomorrow...");
        await generateForDate(tomorrow, true);
      }
    };
    checkPreGeneration();
  }, []);

  const generateForDate = async (date: Date, silent = false) => {
    if (!silent) setLoading(true);
    
    try {
      const settings = getSettings();
      const dateKey = format(date, 'yyyy-MM-dd');
      const theme = settings.futureThemes[dateKey] || '';
      
      const newContent = await generateContent(
        settings.apiKey,
        dateKey,
        theme,
        settings.defaultStyle
      );
      
      saveDailyContent(newContent);
      
      const currentViewKey = format(selectedDateRef.current, 'yyyy-MM-dd');
      if (dateKey === currentViewKey) {
        setContent(newContent);
      }
    } catch (err) {
      console.error("Generation failed", err);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const handleGallerySelect = (date: Date) => {
    setSelectedDate(date);
    // Scroll back to the card view (Page 1)
    if (rightPaneRef.current) {
      rightPaneRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden bg-gray-50 text-gray-900 font-sans">
      
      {/* Left: Calendar Zone */}
      {/* Mobile: Top section. Desktop: Left fixed width 40% */}
      <div className="w-full md:w-5/12 h-auto md:h-full border-b md:border-b-0 md:border-r border-gray-100 bg-white z-10 flex flex-col items-center justify-center relative shadow-sm shrink-0">
        <div className="w-full h-full p-4 md:p-12 flex items-center justify-center">
            {/* Calendar Container - Centered */}
            <div className="w-full max-w-sm">
                 <CalendarView 
                  currentDate={selectedDate} 
                  onDateSelect={setSelectedDate} 
                />
            </div>
        </div>
      </div>

      {/* Right: Content Viewport */}
      <div className="flex-1 w-full relative bg-gray-50/50 flex flex-col md:flex-row overflow-hidden">
        
        {/* Scroll Container */}
        <div 
          ref={rightPaneRef}
          className="
            w-full h-full 
            overflow-y-auto md:overflow-y-hidden 
            md:overflow-x-auto md:snap-x md:snap-mandatory 
            flex flex-col md:flex-row
            scrollbar-hide
          "
          style={{ scrollBehavior: 'smooth' }}
        >
          
          {/* Page 1: Card View - Reduced width to allow Gallery peek */}
          <div className="w-full md:w-[65%] h-auto md:h-full flex-shrink-0 md:snap-center flex items-center justify-center md:justify-end md:pr-16 p-4 md:p-8 relative">
             
             {/* Main Card - Strict Height 80vh */}
             <div className="w-full max-w-md h-[80vh] transition-all duration-500 z-10 shadow-sm"> 
               <ContentCard 
                 content={content} 
                 loading={loading}
                 onCustomizeClick={() => setIsSettingsOpen(true)}
               />
             </div>
             
             {/* Chevron Hint - Subtle */}
             <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 flex-col items-center gap-2 text-gray-300 z-20 animate-pulse pointer-events-none">
                <ChevronRight className="w-6 h-6" />
             </div>
          </div>

          {/* Page 2: Gallery View - Continuous Flow */}
          <div className="w-full md:w-full h-full flex-shrink-0 md:snap-start flex items-center">
             <GalleryView onSelect={handleGallerySelect} />
          </div>

        </div>

        {/* Right Edge Gradient Fade (Desktop Only) - Fixed to Wrapper */}
        <div className="hidden md:block absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50/90 to-transparent pointer-events-none z-30" />

      </div>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        selectedDate={selectedDate}
      />
    </div>
  );
}

export default App;
