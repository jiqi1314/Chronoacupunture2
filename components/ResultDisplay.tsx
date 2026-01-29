import React, { useState } from 'react';
import { AcupointResult } from '../types';
import { ArrowRightLeft, Info, Hand, Footprints } from 'lucide-react';
import { AcupointDetailModal } from './AcupointDetailModal';

interface ResultDisplayProps {
  acupoint: AcupointResult;
  pairedAcupoint?: AcupointResult;
  symptoms?: string;
}

const SingleAcupointView: React.FC<{
  acupoint: AcupointResult;
  label: string;
  isMain?: boolean;
  bgColorClass: string;
  badgeColorClass: string;
  textColorClass: string;
  onViewDetails: () => void;
}> = ({ acupoint, label, isMain, bgColorClass, badgeColorClass, textColorClass, onViewDetails }) => {
  
  // Dynamic padding to prevent overlap with the absolute centered badge on mobile
  // Mobile (flex-col): 
  // - Top card (isMain) needs extra bottom padding
  // - Bottom card (!isMain) needs extra top padding
  // Desktop (flex-row):
  // - Uniform padding
  const paddingClass = isMain 
    ? "pt-8 px-6 pb-24 md:p-8" 
    : "pt-24 px-6 pb-8 md:p-8";

  const BodyIcon = acupoint.bodyPart === 'hand' ? Hand : Footprints;

  return (
    <div className={`relative flex-1 text-center overflow-hidden ${bgColorClass} flex flex-col items-center justify-center min-h-[280px] md:min-h-[340px] transition-colors duration-300 ${paddingClass}`}>
      {/* Decorative Background Character */}
      <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-black/[0.03] font-bold text-[8rem] md:text-[12rem] pointer-events-none serif select-none leading-none`}>
        {acupoint.gua}
      </div>

      <div className="relative z-10 flex flex-col items-center w-full">
        <span className={`inline-flex items-center px-3 py-1 ${badgeColorClass} backdrop-blur-sm text-xs font-bold tracking-wider rounded-full mb-4 md:mb-6 shadow-sm border border-black/5`}>
          <BodyIcon className="w-3 h-3 mr-1.5 opacity-70" />
          靈龜八法 · {label}
        </span>
        
        <h2 className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-2 md:mb-3 serif tracking-tight ${textColorClass} drop-shadow-sm`}>
          {acupoint.name}
        </h2>
        
        <div className="text-sm md:text-lg text-stone-500 font-medium mb-5 md:mb-6 serif tracking-wide">
          {acupoint.meridian}
        </div>

        <div className="bg-white/60 backdrop-blur-md px-4 py-2 rounded-lg border border-stone-200/50 mb-6 shadow-sm flex flex-col items-center justify-center min-w-[100px]">
          <span className="text-[10px] text-stone-400 uppercase tracking-widest mb-0.5">對應卦象</span>
          <span className={`font-bold text-base md:text-lg ${textColorClass}`}>{acupoint.gua} ({acupoint.code})</span>
        </div>

        <button 
          onClick={onViewDetails}
          className="group flex items-center text-xs md:text-sm font-medium text-stone-500 hover:text-emerald-700 transition-all bg-white/50 hover:bg-white px-4 py-2 rounded-full border border-stone-200 hover:border-emerald-200 shadow-sm hover:shadow-md"
        >
          <Info className="w-3 h-3 md:w-4 md:h-4 mr-2 text-stone-400 group-hover:text-emerald-500 transition-colors" />
          查看穴位詳情
        </button>
      </div>
    </div>
  );
};

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ acupoint, pairedAcupoint, symptoms }) => {
  const [selectedAcupoint, setSelectedAcupoint] = useState<AcupointResult | null>(null);

  return (
    <>
      <div className="rounded-2xl shadow-lg shadow-stone-200/50 border border-stone-100 overflow-hidden mb-8 flex flex-col md:flex-row bg-white relative">
        
        {/* Divider for mobile */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-stone-200/60 md:hidden z-20"></div>
        {/* Divider for desktop */}
        <div className="absolute inset-y-0 left-1/2 w-px bg-stone-200/60 hidden md:block z-20"></div>
        
        {/* Main Acupoint (Left) */}
        <SingleAcupointView 
          acupoint={acupoint}
          label="開穴"
          isMain={true}
          bgColorClass="bg-gradient-to-br from-emerald-50/80 via-white to-stone-50"
          badgeColorClass="bg-emerald-100/80 text-emerald-900"
          textColorClass="text-emerald-900"
          onViewDetails={() => setSelectedAcupoint(acupoint)}
        />

        {/* Center Group (Icon + Symptoms) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center justify-center pointer-events-none w-full max-w-[200px]">
          
          {/* Connector Icon */}
          <div className="bg-white p-2 rounded-full shadow-md border border-stone-100 text-stone-400 mb-2 pointer-events-auto ring-4 ring-stone-50/50">
            <ArrowRightLeft className="w-4 h-4 md:w-5 md:h-5" />
          </div>

          {/* Symptoms Bubble (Center) */}
          {pairedAcupoint && symptoms && (
            <div className="bg-white/95 backdrop-blur-md shadow-lg shadow-stone-200/50 border border-stone-200/80 rounded-xl px-4 py-2 text-center pointer-events-auto mt-2 animate-in zoom-in-95 duration-300">
               <span className="block text-[10px] text-stone-400 font-bold tracking-wider uppercase mb-0.5">主治</span>
               <span className="block text-sm md:text-base font-bold text-stone-800 whitespace-nowrap">{symptoms}</span>
            </div>
          )}

        </div>

        {/* Paired Acupoint (Right) */}
        {pairedAcupoint ? (
          <SingleAcupointView 
            acupoint={pairedAcupoint}
            label="配穴"
            isMain={false}
            bgColorClass="bg-gradient-to-bl from-amber-50/80 via-white to-stone-50"
            badgeColorClass="bg-amber-100/80 text-amber-900"
            textColorClass="text-stone-800"
            onViewDetails={() => setSelectedAcupoint(pairedAcupoint)}
          />
        ) : (
          <div className="flex-1 p-8 flex items-center justify-center bg-stone-50 text-stone-400 min-h-[280px] md:min-h-[340px]">
             <span>無配穴資料</span>
          </div>
        )}

      </div>

      {/* Detail Modal */}
      {selectedAcupoint && (
        <AcupointDetailModal 
          acupoint={selectedAcupoint} 
          isOpen={!!selectedAcupoint} 
          onClose={() => setSelectedAcupoint(null)} 
        />
      )}
    </>
  );
};