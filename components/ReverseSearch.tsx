import React, { useState } from 'react';
import { Search, Calendar, Clock, ArrowRight, Loader2, Tag, Stethoscope, Hand, Footprints, X, SearchX } from 'lucide-react';
import { searchFutureOpenings } from '../services/lingGuiService';
import { SearchResult } from '../types';

interface Props {
  currentDate: Date;
  onSelectDate: (date: Date) => void;
}

const QUICK_ACUPOINTS = ['公孫', '內關', '外關', '足臨泣', '申脈', '後溪', '列缺', '照海'];
const QUICK_SYMPTOMS = ['心胸胃病', '頸肩目內眥病', '頭面耳病', '咽喉胸膈病'];

export const ReverseSearch: React.FC<Props> = ({ currentDate, onSelectDate }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    
    setQuery(searchTerm);
    setIsSearching(true);
    setHasSearched(true);
    
    // Simulate tiny delay for UX (so loader shows)
    setTimeout(() => {
      const found = searchFutureOpenings(currentDate, searchTerm);
      setResults(found);
      setIsSearching(false);
    }, 300);
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    performSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="p-6 border-b border-stone-100 bg-stone-50/50">
        <h3 className="text-lg font-bold text-stone-800 flex items-center mb-2">
          <Search className="w-5 h-5 mr-2 text-emerald-600" />
          尋找開穴時間
        </h3>
        <p className="text-sm text-stone-500">
          輸入關鍵字或點擊下方標籤，搜尋未來 10 天的開穴時段。
        </p>
      </div>

      <div className="p-6">
        <form onSubmit={handleSearch} className="relative mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="輸入穴位或症狀搜尋..."
            className="w-full pl-12 pr-24 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all bg-stone-50 focus:bg-white"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
          
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
            {/* Clear Button */}
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 text-stone-400 hover:text-stone-600 hover:bg-stone-200/50 rounded-full transition-colors mr-1"
                title="清除"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Search Button */}
            <button 
              type="submit"
              disabled={!query.trim() || isSearching}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[4rem]"
            >
              {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : '搜尋'}
            </button>
          </div>
        </form>

        {/* Quick Select Chips */}
        <div className="mb-8 space-y-5">
           {/* Acupoints */}
           <div>
             <div className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">
               <Tag className="w-3 h-3 mr-1.5" />
               快速選擇穴位
             </div>
             <div className="flex flex-wrap gap-2">
               {QUICK_ACUPOINTS.map(name => (
                 <button
                   key={name}
                   onClick={() => performSearch(name)}
                   type="button"
                   className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200
                     ${query === name 
                       ? 'bg-emerald-100 text-emerald-800 border-emerald-200 ring-1 ring-emerald-200 shadow-sm scale-105' 
                       : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50'
                     }`}
                 >
                   {name}
                 </button>
               ))}
             </div>
           </div>

           {/* Symptoms */}
           <div>
             <div className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">
               <Stethoscope className="w-3 h-3 mr-1.5" />
               按主治病症尋找
             </div>
             <div className="flex flex-wrap gap-2">
               {QUICK_SYMPTOMS.map(sym => (
                 <button
                   key={sym}
                   onClick={() => performSearch(sym)}
                   type="button"
                   className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200
                     ${query === sym 
                       ? 'bg-amber-100 text-amber-900 border-amber-200 ring-1 ring-amber-200 shadow-sm scale-105' 
                       : 'bg-white text-stone-600 border-stone-200 hover:border-amber-300 hover:text-amber-800 hover:bg-amber-50'
                     }`}
                 >
                   {sym}
                 </button>
               ))}
             </div>
           </div>
        </div>

        <div className="space-y-3">
          {hasSearched && results.length === 0 && !isSearching && (
             <div className="flex flex-col items-center justify-center py-10 px-4 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200">
               <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                 <SearchX className="w-6 h-6 text-stone-400" />
               </div>
               <p className="text-stone-600 font-medium mb-1">找不到相關結果</p>
               <p className="text-stone-400 text-sm max-w-xs mx-auto">
                 試著輸入不同的穴位名稱或病症關鍵字，或使用上方的快速標籤。
               </p>
            </div>
          )}

          {results.map((res, idx) => {
            const MainIcon = res.analysis.acupoint.bodyPart === 'hand' ? Hand : Footprints;

            return (
              <button
                key={idx}
                onClick={() => {
                  onSelectDate(res.date);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-200 p-4 rounded-xl transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between group text-left shadow-sm hover:shadow-md"
              >
                <div className="flex-1 min-w-0 mb-3 sm:mb-0">
                  <div className="flex items-center text-stone-800 font-bold mb-1">
                    <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-md mr-2 whitespace-nowrap flex items-center">
                      <MainIcon className="w-3 h-3 mr-1 opacity-70" />
                      {res.analysis.acupoint.name}
                    </span>
                    {res.analysis.pairedAcupoint && (
                      <span className="text-stone-400 text-xs flex items-center mr-2 whitespace-nowrap">
                        + {res.analysis.pairedAcupoint.name}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center text-sm text-stone-500 space-x-3">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {res.date.toLocaleDateString('zh-TW', { month: 'numeric', day: 'numeric', weekday: 'short' })}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {res.date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="text-stone-400 text-xs px-1.5 py-0.5 bg-stone-100 rounded">
                      {res.analysis.detail.hourStem}{res.analysis.detail.hourBranch}時
                    </span>
                  </div>
                  
                  {res.matchType === 'symptom' && (
                     <div className="mt-2 text-xs text-stone-500 truncate max-w-full">
                       相關主治: <span className="text-emerald-600 font-medium">{res.highlight}</span>
                     </div>
                  )}
                </div>

                <div className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-50 px-3 py-2 rounded-lg group-hover:bg-emerald-100 transition-colors">
                  前往計算
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};