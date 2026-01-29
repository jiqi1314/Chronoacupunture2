import React, { useState } from 'react';
import { CalculationDetail } from '../types';
import { ChevronDown, ChevronUp, Calculator, HelpCircle } from 'lucide-react';

interface Props {
  detail: CalculationDetail;
}

export const CalculationBreakdown: React.FC<Props> = ({ detail }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-stone-200 rounded-xl bg-white overflow-hidden shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-stone-50 hover:bg-stone-100 transition-colors text-left"
      >
        <div className="flex items-center text-stone-700 font-medium">
          <Calculator className="w-5 h-5 mr-2 text-stone-500" />
          計算過程詳解
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-stone-400" /> : <ChevronDown className="w-5 h-5 text-stone-400" />}
      </button>
      
      {isOpen && (
        <div className="p-4 md:p-6 text-sm text-stone-700 space-y-6">
          
          {/* Step 1: Base Numbers */}
          <div>
            <div className="flex items-center mb-2">
              <h4 className="font-bold text-stone-800 border-l-4 border-emerald-500 pl-2">1. 取數 (日干支 + 時干支)</h4>
              
              {/* Tooltip Trigger */}
              <div className="group relative ml-2 flex items-center">
                <HelpCircle className="w-4 h-4 text-stone-400 hover:text-emerald-600 cursor-help transition-colors" />
                
                {/* Tooltip Content */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-full mt-2 w-72 md:w-80 bg-stone-800/95 backdrop-blur-sm text-stone-50 text-xs rounded-lg p-4 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] pointer-events-none transform origin-top-left md:origin-top">
                  
                  {/* Song 1 */}
                  <div className="font-bold text-emerald-300 mb-2 border-b border-stone-600 pb-2 text-center">
                    八法逐日干支基數歌
                  </div>
                  <div className="leading-relaxed text-center font-serif opacity-95 space-y-1 mb-4">
                    <p>甲己辰戌丑未十，乙庚申酉九為期，</p>
                    <p>丁壬寅卯八成數，戊癸巳午七相宜，</p>
                    <p>丙辛亥子亦七數，逐日干支即得知。</p>
                  </div>

                  {/* Song 2 */}
                  <div className="font-bold text-emerald-300 mb-2 border-b border-stone-600 pb-2 text-center">
                    八法臨時干支基數歌
                  </div>
                  <div className="leading-relaxed text-center font-serif opacity-95 space-y-1 mb-4">
                    <p>甲己子午九宜用，乙庚丑未八無疑，</p>
                    <p>丙辛寅申七作數，丁壬卯酉六須知，</p>
                    <p>戊癸辰戌各有五，巳亥單加四共齊，</p>
                    <p>陽日除九陰除六，不及零餘穴下推。</p>
                  </div>

                  {/* Song 3 */}
                  <div className="font-bold text-emerald-300 mb-2 border-b border-stone-600 pb-2 text-center">
                    《針灸大全》八法歌
                  </div>
                  <div className="leading-relaxed text-center font-serif opacity-95 space-y-1">
                    <p>坎一聯申脉，照海坤二五，</p>
                    <p>震三屬外關，巽四臨泣數，</p>
                    <p>乾六是公孫，兑七後溪府，</p>
                    <p>艮八属内關，離九列缺主。</p>
                  </div>

                  {/* Arrow pointing UP */}
                  <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 -top-1.5 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-stone-800/95"></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-stone-50 p-3 rounded-lg border border-stone-100 text-center">
                <div className="text-stone-400 text-xs mb-1">日干 ({detail.dayStem})</div>
                <div className="font-bold text-lg">{detail.dayStemScore}</div>
              </div>
              <div className="bg-stone-50 p-3 rounded-lg border border-stone-100 text-center">
                <div className="text-stone-400 text-xs mb-1">日支 ({detail.dayBranch})</div>
                <div className="font-bold text-lg">{detail.dayBranchScore}</div>
              </div>
              <div className="bg-stone-50 p-3 rounded-lg border border-stone-100 text-center">
                <div className="text-stone-400 text-xs mb-1">時干 ({detail.hourStem})</div>
                <div className="font-bold text-lg">{detail.hourStemScore}</div>
              </div>
              <div className="bg-stone-50 p-3 rounded-lg border border-stone-100 text-center">
                <div className="text-stone-400 text-xs mb-1">時支 ({detail.hourBranch})</div>
                <div className="font-bold text-lg">{detail.hourBranchScore}</div>
              </div>
            </div>
            <div className="mt-2 text-center text-stone-500">
               總和 = {detail.dayStemScore} + {detail.dayBranchScore} + {detail.hourStemScore} + {detail.hourBranchScore} = <span className="font-bold text-emerald-600 text-lg">{detail.totalScore}</span>
            </div>
          </div>

          {/* Step 2: Divisor Logic */}
          <div>
            <h4 className="font-bold text-stone-800 mb-2 border-l-4 border-emerald-500 pl-2">2. 定陰陽 (除數)</h4>
            <div className="bg-stone-50 p-4 rounded-lg border border-stone-100">
              <p className="mb-2">
                日干為 <span className="font-bold text-lg mx-1">{detail.dayStem}</span>，
                屬 <span className={`font-bold ${detail.isYangDay ? 'text-red-600' : 'text-blue-600'}`}>{detail.isYangDay ? '陽' : '陰'}</span> 日。
              </p>
              <p className="text-stone-600">
                口訣：陽日除九，陰日除六。故除數為 <span className="font-bold text-stone-900">{detail.divisor}</span>。
              </p>
            </div>
          </div>

          {/* Step 3: Final Calculation */}
          <div>
            <h4 className="font-bold text-stone-800 mb-2 border-l-4 border-emerald-500 pl-2">3. 求余數 (取穴)</h4>
            <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
              <div className="flex flex-col items-center justify-center">
                <div className="text-lg font-mono mb-2 text-emerald-800">
                  {detail.totalScore} ÷ {detail.divisor} = 商 ... <span className="font-bold text-2xl">{detail.remainder}</span>
                </div>
                <p className="text-sm text-emerald-700 text-center">
                  {detail.remainder === 0 
                    ? `※ 餘數為 0 (除盡)，依規矩取除數 ${detail.divisor} 為結果。`
                    : `餘數為 ${detail.remainder}，取 ${detail.remainder} 為結果。`
                  }
                </p>
                <div className="mt-3 pt-3 border-t border-emerald-200 w-full text-center">
                   <span className="text-stone-500">最終納卦數：</span>
                   <span className="font-bold text-3xl text-emerald-700 ml-2">{detail.finalNumber}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};