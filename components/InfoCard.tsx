import React from 'react';
import { Calendar, Clock } from 'lucide-react';

interface InfoCardProps {
  date: Date;
  lunarString: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({ date, lunarString }) => {
  const formattedDate = date.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });
  
  const formattedTime = date.toLocaleTimeString('zh-TW', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4 mb-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div className="flex items-center text-stone-600">
          <Calendar className="w-5 h-5 mr-2 text-emerald-600" />
          <span className="font-medium">{formattedDate}</span>
        </div>
        <div className="flex items-center text-stone-600">
          <Clock className="w-5 h-5 mr-2 text-emerald-600" />
          <span className="font-medium text-lg">{formattedTime}</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-stone-100">
        <div className="text-center md:text-left">
          <span className="text-xs uppercase tracking-wider text-stone-400">農曆干支</span>
          <p className="text-lg text-emerald-800 font-bold serif tracking-wide mt-1">
            {lunarString}
          </p>
        </div>
      </div>
    </div>
  );
};
