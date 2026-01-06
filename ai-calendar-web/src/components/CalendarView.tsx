import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isSameDay } from 'date-fns';

interface CalendarViewProps {
  currentDate: Date;
  onDateSelect: (date: Date) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ currentDate, onDateSelect }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  return (
    <div className="flex flex-col w-full px-4 py-6 md:p-0">
      <div className="mb-8 md:mb-12">
        <h1 className="text-6xl md:text-8xl font-light text-gray-900 mb-2 tracking-tighter">{format(currentDate, 'dd')}</h1>
        <div className="flex items-baseline gap-3">
          <h2 className="text-2xl text-gray-500 font-medium uppercase tracking-widest">
            {format(currentDate, 'EEEE')}
          </h2>
          <span className="text-gray-300">|</span>
          <h3 className="text-xl text-gray-400 font-light">
            {format(currentDate, 'MMMM yyyy')}
          </h3>
        </div>
      </div>
      
      <div className="w-full max-w-sm">
        <div className="grid grid-cols-7 gap-4 text-center text-xs font-bold text-gray-300 mb-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d}>{d}</div>)}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {days.map(day => (
            <button
              key={day.toISOString()}
              onClick={() => onDateSelect(day)}
              className={`
                aspect-square flex items-center justify-center rounded-full text-sm transition-all
                ${isSameDay(day, currentDate) 
                  ? 'bg-black text-white shadow-lg scale-110' 
                  : 'text-gray-600 hover:bg-gray-200'}
                ${isToday(day) && !isSameDay(day, currentDate) 
                  ? 'ring-1 ring-gray-300 font-semibold' 
                  : ''}
              `}
            >
              {format(day, 'd')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
