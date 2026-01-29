import React, { useMemo } from 'react';
import { getDailySchedule, generateMonthICS } from '../services/lingGuiService';
import { DailyScheduleItem } from '../types';
import { Calendar, Clock, Hand, Footprints, ChevronRight, Download } from 'lucide-react';

interface Props {
  currentDate: Date;
  onSelectTime: (date: Date) => void;
}

export const DailySchedule: React.FC<Props> = ({ currentDate, onSelectTime }) => {
  const schedule = useMemo(() => getDailySchedule(currentDate), [currentDate]);

  const handleExportICS = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const icsContent = generateMonthICS(year, month);
    
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ling_gui_schedule_${year}_${(month + 1).toString().padStart(2, '0')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="p-6 border-b border-stone-100 bg-stone-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-stone-800 flex items-center mb-1">
            <Calendar className="w-5 h-5 mr-2 text-emerald-600" />
            今日時辰開穴一覽
          </h3>
          <p className="text-sm text-stone-500">
             {currentDate.toLocaleDateString('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' })} · 十二時辰對應穴位
          </p>
        </div>
        <button 
          onClick={handleExportICS}
          className="flex items-center justify-center px-4 py-2 bg-stone-200 hover:bg-emerald-600 hover:text-white text-stone-600 rounded-lg text-sm font-bold transition-colors"
          title="匯出本月開穴月曆 (.ics)"
        >
          <Download className="w-4 h-4 mr-2" />
          匯出本月月曆
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[600px] md:min-w-0">
          <div className="grid grid-cols-12 bg-stone-100 border-b border-stone-200 text-xs text-stone-500 font-medium py-2 px-4 uppercase tracking-wider">
            <div className="col-span-3 md:col-span-2">時辰 (時間)</div>
            <div className="col-span-2 md:col-span-2">干支</div>
            <div className="col-span-3 md:col-span-3">開穴 (主)</div>
            <div className="col-span-3 md:col-span-3">配穴 (客)</div>
            <div className="col-span-1 text-right"></div>
          </div>

          <div className="divide-y divide-stone-100">
            {schedule.map((item, idx) => {
              const { analysis } = item;
              const MainIcon = analysis.acupoint.bodyPart === 'hand' ? Hand : Footprints;
              
              return (
                <div 
                  key={idx}
                  onClick={() => {
                    onSelectTime(item.startTime);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`grid grid-cols-12 items-center py-4 px-4 hover:bg-emerald-50 cursor-pointer transition-colors group
                    ${item.isCurrent ? 'bg-emerald-50/60 ring-1 ring-inset ring-emerald-100' : 'bg-white'}
                  `}
                >
                  {/* Time / Branch Name */}
                  <div className="col-span-3 md:col-span-2 flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                       <span className="w-6 h-6 rounded-full bg-stone-200 text-stone-600 flex items-center justify-center text-sm font-serif font-bold">
                         {item.branchName}
                       </span>
                       <span className={`text-sm font-bold ${item.isCurrent ? 'text-emerald-700' : 'text-stone-700'}`}>
                         {item.timeRange.split(' - ')[0]}
                       </span>
                    </div>
                    <span className="text-[10px] text-stone-400 pl-8 hidden md:block">
                      {item.timeRange}
                    </span>
                  </div>

                  {/* Stem/Branch */}
                  <div className="col-span-2 md:col-span-2 text-stone-600 font-serif">
                    {analysis.detail.hourStem}{analysis.detail.hourBranch}時
                  </div>

                  {/* Main Acupoint */}
                  <div className="col-span-3 md:col-span-3 flex items-center">
                    <MainIcon className={`w-3 h-3 mr-1.5 ${item.isCurrent ? 'text-emerald-500' : 'text-stone-400'}`} />
                    <span className={`font-bold ${item.isCurrent ? 'text-emerald-800' : 'text-stone-800'}`}>
                      {analysis.acupoint.name}
                    </span>
                    <span className="text-xs text-stone-400 ml-1 scale-90 origin-left">
                      ({analysis.acupoint.gua})
                    </span>
                  </div>

                  {/* Paired Acupoint */}
                  <div className="col-span-3 md:col-span-3">
                    {analysis.pairedAcupoint ? (
                      <span className="text-stone-600 text-sm">
                        {analysis.pairedAcupoint.name}
                      </span>
                    ) : (
                      <span className="text-stone-300 text-xs">-</span>
                    )}
                  </div>

                  {/* Action */}
                  <div className="col-span-1 flex justify-end">
                     <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-emerald-500 transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Footer hint */}
      <div className="bg-stone-50 px-6 py-3 border-t border-stone-100">
        <p className="text-xs text-stone-400 flex items-center">
          <Clock className="w-3 h-3 mr-1.5" />
          點擊任意時段即可查看詳細計算與穴位位置
        </p>
      </div>
    </div>
  );
};