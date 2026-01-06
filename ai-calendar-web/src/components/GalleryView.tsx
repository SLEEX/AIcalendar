import React, { useEffect, useState } from 'react';
import type { DailyContent } from '../lib/types';
import { getAllHistory } from '../lib/storage';
import { format } from 'date-fns';
import { Image as ImageIcon } from 'lucide-react';

interface GalleryViewProps {
  onSelect: (date: Date) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ onSelect }) => {
  const [history, setHistory] = useState<DailyContent[]>([]);

  // Refresh history every time component mounts or is focused
  // For simplicity, we just load on mount. 
  // Ideally, if we generate new content, this should update.
  useEffect(() => {
    setHistory(getAllHistory());
    
    // Optional: listen for storage events to update real-time
    const handleStorage = () => setHistory(getAllHistory());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Prepare display items (Fixed 8 items for 2x4 grid)
  const MAX_ITEMS = 8;
  const placeholdersNeeded = Math.max(0, MAX_ITEMS - history.length);
  const displayItems = [...history, ...Array(placeholdersNeeded).fill(null)].slice(0, MAX_ITEMS);

  return (
    <div className="h-[80vh] w-full overflow-hidden p-4">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 shrink-0">
          Collection
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 flex-1 min-h-0">
          {displayItems.map((item, index) => (
            <div 
              key={item ? item.date : `placeholder-${index}`}
              onClick={() => item && onSelect(new Date(item.date))}
              className={`
                group bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 h-full flex flex-col
                ${item ? 'cursor-pointer hover:shadow-xl transform hover:-translate-y-1' : 'opacity-60'}
              `}
            >
              <div className="flex-1 overflow-hidden bg-gray-50 flex items-center justify-center relative">
                {item ? (
                  <img 
                    src={item.imageUrl} 
                    alt={item.theme}
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
                    loading="lazy"
                  />
                ) : (
                  <ImageIcon className="text-gray-300 w-12 h-12 opacity-30" />
                )}
              </div>
              <div className="p-3 shrink-0">
                {item ? (
                  <>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                      {format(new Date(item.date), 'MMM d, yyyy')}
                    </div>
                    <h3 className="font-serif text-base text-gray-900 truncate">{item.theme}</h3>
                  </>
                ) : (
                  <>
                     <div className="h-3 w-16 bg-gray-100 rounded mb-2" />
                     <div className="h-4 w-24 bg-gray-100 rounded" />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
