import React, { useRef, useLayoutEffect, useEffect, useMemo } from 'react';
import { Clock, List, Calculator, Search } from 'lucide-react';

interface ScrollColumnProps {
  options: number[];
  value: number;
  onChange: (value: number) => void;
  label: string;
  format?: (val: number) => string;
}

const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 3; // 3 items visible (1 above, 1 selected, 1 below) -> height 120px

const ScrollColumn: React.FC<ScrollColumnProps> = ({ options, value, onChange, label, format }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);
  const timeoutRef = useRef<number>(0);

  // Scroll to position when value changes externally (and on mount)
  useLayoutEffect(() => {
    if (containerRef.current && !isScrolling.current) {
      const index = options.indexOf(value);
      if (index !== -1) {
        containerRef.current.scrollTop = index * ITEM_HEIGHT;
      }
    }
  }, [value, options]);

  // Fallback to ensure scroll position is correct after browser paint/restoration
  // This fixes issues where the picker might start at the top (1976) on refresh
  useEffect(() => {
    const timer = setTimeout(() => {
       if (containerRef.current && !isScrolling.current) {
          const index = options.indexOf(value);
          if (index !== -1 && Math.abs(containerRef.current.scrollTop - index * ITEM_HEIGHT) > 1) {
             containerRef.current.scrollTop = index * ITEM_HEIGHT;
          }
       }
    }, 100);
    return () => clearTimeout(timer);
  }, []); // Run only on mount

  const handleScroll = () => {
    if (!containerRef.current) return;
    isScrolling.current = true;
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = window.setTimeout(() => {
      if (!containerRef.current) return;
      
      const scrollTop = containerRef.current.scrollTop;
      const index = Math.round(scrollTop / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(index, options.length - 1));
      
      const newValue = options[clampedIndex];
      
      // Ensure visual alignment (Smooth snap to exact position)
      const targetScrollTop = clampedIndex * ITEM_HEIGHT;
      if (Math.abs(scrollTop - targetScrollTop) > 1) { 
        containerRef.current.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth'
        });
      }

      if (newValue !== value) {
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(10);
        }
        onChange(newValue);
      }
      
      isScrolling.current = false;
    }, 100);
  };

  return (
    <div className="flex flex-col items-center flex-1 min-w-0">
      <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">{label}</span>
      <div className="relative h-[120px] w-full max-w-[80px] touch-pan-y select-none">
        
        {/* Selection Highlight Bar */}
        <div className="absolute top-[40px] left-0 right-0 h-[40px] bg-emerald-100/60 rounded-md border border-emerald-200/50 pointer-events-none z-0 shadow-sm"></div>
        
        {/* Gradient Overlay Masks for 'Fade' effect */}
        <div className="absolute top-0 left-0 right-0 h-[40px] bg-gradient-to-b from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[40px] bg-gradient-to-t from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

        {/* Scroll Container */}
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="absolute inset-0 overflow-y-auto snap-y snap-mandatory scrollbar-hide z-10 py-[40px]"
          style={{ scrollBehavior: 'smooth' }}
        >
          {options.map((opt) => (
            <div 
              key={opt}
              onClick={() => {
                const idx = options.indexOf(opt);
                if (containerRef.current) {
                  containerRef.current.scrollTo({ top: idx * ITEM_HEIGHT, behavior: 'smooth' });
                }
              }}
              className={`h-[40px] flex items-center justify-center snap-center cursor-pointer transition-all duration-200 font-sans tabular-nums
                ${opt === value 
                  ? 'text-emerald-700 font-bold text-2xl scale-110' 
                  : 'text-stone-300 text-base font-normal scale-90 opacity-60'}`}
            >
              {format ? format(opt) : opt.toString().padStart(2, '0')}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface Props {
  date: Date;
  onChange: (date: Date) => void;
  onSetNow: () => void;
  viewMode: 'analysis' | 'schedule' | 'search';
  onViewModeChange: (mode: 'analysis' | 'schedule' | 'search') => void;
}

export const ScrollDatePicker: React.FC<Props> = ({ date, onChange, onSetNow, viewMode, onViewModeChange }) => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();

  // Memoize options to prevent unnecessary re-renders and scroll jumps
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const years = useMemo(() => Array.from({ length: 101 }, (_, i) => currentYear - 50 + i), [currentYear]);
  const months = useMemo(() => Array.from({ length: 12 }, (_, i) => i + 1), []);
  
  const daysInCurrentMonth = useMemo(() => new Date(year, month, 0).getDate(), [year, month]);
  const days = useMemo(() => Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1), [daysInCurrentMonth]);
  
  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const minutes = useMemo(() => Array.from({ length: 60 }, (_, i) => i), []);

  const updateDate = (type: 'year' | 'month' | 'day' | 'hour' | 'minute', val: number) => {
    const newDate = new Date(date);
    switch (type) {
      case 'year': {
        const targetMonthIndex = newDate.getMonth();
        const targetDay = newDate.getDate();
        const daysInTargetMonth = new Date(val, targetMonthIndex + 1, 0).getDate();
        newDate.setFullYear(val);
        if (targetDay > daysInTargetMonth) newDate.setDate(daysInTargetMonth);
        break;
      }
      case 'month': {
        const targetYear = newDate.getFullYear();
        const targetDay = newDate.getDate();
        const daysInNewMonth = new Date(targetYear, val, 0).getDate();
        newDate.setDate(1); 
        newDate.setMonth(val - 1);
        newDate.setDate(Math.min(targetDay, daysInNewMonth));
        break;
      }
      case 'day': newDate.setDate(val); break;
      case 'hour': newDate.setHours(val); break;
      case 'minute': newDate.setMinutes(val); break;
    }
    onChange(newDate);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 border-b border-stone-50 bg-stone-50/50 gap-3 sm:gap-0">
        <span className="text-sm font-bold text-stone-600 tracking-wide">日期時間設定</span>
        
        <div className="flex flex-wrap items-center gap-2">
          {/* Analysis Button (Return Home) */}
          {viewMode !== 'analysis' && (
            <button 
              onClick={() => onViewModeChange('analysis')}
              className="text-xs flex items-center px-3 py-1.5 rounded-full transition-colors font-bold shadow-sm border bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50 whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5 mr-1.5" />
              返回計算結果
            </button>
          )}

          {/* Schedule Button */}
          {viewMode !== 'schedule' && (
            <button 
              onClick={() => onViewModeChange('schedule')}
              className="text-xs flex items-center px-3 py-1.5 rounded-full transition-colors font-bold shadow-sm border bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50 whitespace-nowrap"
            >
              <List className="w-3.5 h-3.5 mr-1.5" />
              今日時辰開穴一覽
            </button>
          )}

          {/* Search Button */}
          {viewMode !== 'search' && (
            <button 
              onClick={() => onViewModeChange('search')}
              className="text-xs flex items-center px-3 py-1.5 rounded-full transition-colors font-bold shadow-sm border bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50 whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 mr-1.5" />
              尋找開穴時間
            </button>
          )}

          {/* Return Now */}
          <button 
            onClick={onSetNow}
            className="text-xs flex items-center bg-stone-100 hover:bg-stone-200 text-stone-600 px-4 py-1.5 rounded-full transition-colors font-bold shadow-sm border border-stone-200 whitespace-nowrap"
          >
            <Clock className="w-3.5 h-3.5 mr-1.5" />
            返回現在
          </button>
        </div>
      </div>
      <div className="p-6 grid grid-cols-5 gap-2 md:gap-6 bg-white">
         <ScrollColumn label="年" options={years} value={year} onChange={(v) => updateDate('year', v)} />
         <ScrollColumn label="月" options={months} value={month} onChange={(v) => updateDate('month', v)} />
         <ScrollColumn label="日" options={days} value={day} onChange={(v) => updateDate('day', v)} />
         <ScrollColumn label="時" options={hours} value={hour} onChange={(v) => updateDate('hour', v)} />
         <ScrollColumn label="分" options={minutes} value={minute} onChange={(v) => updateDate('minute', v)} />
      </div>
    </div>
  );
};