import React from 'react';
import type { DailyContent } from '../lib/types';
import { Settings, Share2, Info } from 'lucide-react';

interface ContentCardProps {
  content: DailyContent | null;
  loading: boolean;
  onCustomizeClick: () => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({ content, loading, onCustomizeClick }) => {
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100/50 rounded-3xl animate-pulse">
        <div className="text-gray-400 font-light tracking-wider">CREATING MASTERPIECE...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-50 rounded-3xl p-8 text-center">
        <div className="text-gray-400 mb-4 font-light">No collection found for this date.</div>
        <button 
          onClick={onCustomizeClick}
          className="px-6 py-2 bg-black text-white rounded-full text-sm hover:bg-gray-800 transition-colors"
        >
          Generate Art
        </button>
      </div>
    );
  }

  return (
    <div className="relative h-full flex flex-col justify-center max-w-2xl mx-auto p-4">
      <div className="bg-white p-4 rounded-[2rem] shadow-2xl shadow-gray-200/50 transition-all duration-500 ease-out hover:rotate-1 h-full flex flex-col">
        <div className="relative flex-1 w-full overflow-hidden rounded-[1.5rem] bg-gray-100">
          <img 
            src={content.imageUrl} 
            alt={content.theme} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 flex gap-2">
             <button className="p-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full hover:bg-white/40 transition-colors text-white shadow-sm">
                <Share2 size={18} />
             </button>
          </div>
        </div>
        
        <div className="mt-6 px-4 pb-4 shrink-0">
          <div className="flex justify-between items-baseline mb-4">
            <h2 className="text-2xl font-serif text-gray-900 tracking-tight">{content.theme}</h2>
            <button 
              onClick={onCustomizeClick}
              className="group p-2 -mr-2 text-gray-300 hover:text-gray-900 transition-colors"
              title="Customize Future"
            >
              <Settings size={20} className="group-hover:rotate-90 transition-transform duration-500" />
            </button>
          </div>
          
          <div className="flex gap-4 text-sm text-gray-600 leading-relaxed font-light">
            <Info size={18} className="shrink-0 mt-0.5 text-gray-400" />
            <p>{content.trivia}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
