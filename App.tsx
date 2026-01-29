import React, { useState, useMemo } from 'react';
import { calculateLingGui } from './services/lingGuiService';
import { InfoCard } from './components/InfoCard';
import { ResultDisplay } from './components/ResultDisplay';
import { CalculationBreakdown } from './components/CalculationDetail';
import { ScrollDatePicker } from './components/ScrollDatePicker';
import { ReverseSearch } from './components/ReverseSearch';
import { DailySchedule } from './components/DailySchedule';
import { Share2, Check } from 'lucide-react';

const App: React.FC = () => {
  // Initialize with current date/time, zeroing out seconds for cleaner UI behavior
  const [currentDate, setCurrentDate] = useState<Date>(() => {
    const now = new Date();
    now.setSeconds(0, 0);
    return now;
  });
  
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);
  const [viewMode, setViewMode] = useState<'analysis' | 'schedule' | 'search'>('analysis');

  const setNow = () => {
    const now = new Date();
    now.setSeconds(0, 0);
    setCurrentDate(now);
  };

  // Recalculate whenever currentDate changes
  const analysis = useMemo(() => calculateLingGui(currentDate), [currentDate]);

  const handleShare = async () => {
    const { gregorianDate, lunarString, acupoint, pairedAcupoint, symptoms, detail } = analysis;
    
    const dateStr = gregorianDate.toLocaleString('zh-TW', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit', 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
    
    let text = `【靈龜八法針灸計算】\n`;
    text += `📅 公曆：${dateStr}\n`;
    text += `🌑 農曆：${lunarString}\n`;
    text += `\n-------------------\n\n`;
    
    text += `📍 開穴：${acupoint.name}\n`;
    text += `   經絡：${acupoint.meridian}\n`;
    text += `   定位：${acupoint.position}\n`;
    text += `   功效：${acupoint.functions}\n`;
    
    if (pairedAcupoint) {
      text += `\n🔗 配穴：${pairedAcupoint.name}\n`;
      text += `   經絡：${pairedAcupoint.meridian}\n`;
      if (symptoms) text += `   主治：${symptoms}\n`;
    }
    
    text += `\n-------------------\n\n`;
    text += `📝 計算詳解：\n`;
    text += `日干支：${detail.dayStem}${detail.dayBranch} (基數 ${detail.dayStemScore}+${detail.dayBranchScore})\n`;
    text += `時干支：${detail.hourStem}${detail.hourBranch} (基數 ${detail.hourStemScore}+${detail.hourBranchScore})\n`;
    text += `總分 ${detail.totalScore}，${detail.isYangDay ? '陽日除 9' : '陰日除 6'}\n`;
    text += `餘數：${detail.remainder} (取穴碼 ${detail.finalNumber})`;
  
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
         await navigator.clipboard.writeText(text);
         setShowCopyFeedback(true);
         setTimeout(() => setShowCopyFeedback(false), 2000);
      } else {
         alert("無法自動複製，請截圖保存。");
      }
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-stone-800 pb-12">
      {/* Header */}
      <header className="bg-emerald-800 text-emerald-50 py-6 shadow-lg relative">
        <div className="container mx-auto px-4 flex justify-center items-center relative">
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold serif tracking-widest">
              靈龜八法
            </h1>
            <span className="block text-xs md:text-sm font-sans font-normal opacity-80 mt-1 tracking-normal text-emerald-200">
              Traditional Acupuncture Calculator
            </span>
          </div>
          
          <button 
            onClick={handleShare}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-emerald-700/50 hover:bg-emerald-600 rounded-full transition-all active:scale-95 border border-emerald-600/50"
            aria-label="複製結果"
            title="複製計算結果"
          >
            {showCopyFeedback ? (
              <Check className="w-5 h-5 text-emerald-200 animate-in zoom-in" />
            ) : (
              <Share2 className="w-5 h-5 text-emerald-100" />
            )}
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        
        {/* Date Picker (Common to all views) */}
        <ScrollDatePicker 
          date={currentDate} 
          onChange={setCurrentDate} 
          onSetNow={setNow}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* View Switch */}
        {viewMode === 'analysis' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Info Card */}
            <InfoCard 
              date={analysis.gregorianDate}
              lunarString={analysis.lunarString}
            />

            {/* Result */}
            <ResultDisplay 
              acupoint={analysis.acupoint} 
              pairedAcupoint={analysis.pairedAcupoint}
              symptoms={analysis.symptoms}
            />

            {/* Details */}
            <CalculationBreakdown detail={analysis.detail} />
          </div>
        )}
        
        {viewMode === 'schedule' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Daily Schedule */}
            <DailySchedule 
              currentDate={currentDate} 
              onSelectTime={(d) => {
                setCurrentDate(d);
                setViewMode('analysis');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          </div>
        )}

        {viewMode === 'search' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Reverse Search */}
            <ReverseSearch 
              currentDate={currentDate} 
              onSelectDate={(d) => {
                setCurrentDate(d);
                setViewMode('analysis');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          </div>
        )}
        
        {/* Footer/Disclaimer */}
        <div className="mt-12 text-center p-6 border-t border-stone-200">
          <p className="text-xs text-stone-400 mb-2">
            資料來源參考：《針灸大全》靈龜八法歌诀
          </p>
          <p className="text-xs text-stone-400">
            免責聲明：本應用程式僅供學術研究與參考，非醫療診斷建議。實際操作請諮詢專業中醫師。
          </p>
        </div>

      </main>

      {/* Copy Feedback Toast */}
      <div 
        className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-stone-800 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium transition-all duration-300 pointer-events-none flex items-center ${
          showCopyFeedback ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <Check className="w-4 h-4 mr-2 text-emerald-400" />
        已複製計算結果
      </div>
    </div>
  );
};

export default App;