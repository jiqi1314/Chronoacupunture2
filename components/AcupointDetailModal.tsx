import React from 'react';
import { AcupointResult } from '../types';
import { X, MapPin, Activity, AlertCircle, Search, Hand, Footprints } from 'lucide-react';

interface Props {
  acupoint: AcupointResult;
  isOpen: boolean;
  onClose: () => void;
}

export const AcupointDetailModal: React.FC<Props> = ({ acupoint, isOpen, onClose }) => {
  if (!isOpen) return null;

  const BodyIcon = acupoint.bodyPart === 'hand' ? Hand : Footprints;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-stone-100">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">穴位詳解</span>
            <h3 className="text-2xl font-bold text-stone-800 serif">{acupoint.name}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors text-stone-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-8">
          
          {/* Visual Placeholder with Dynamic Icon */}
          <div className="bg-stone-100 rounded-xl p-8 flex flex-col items-center justify-center text-center border-2 border-dashed border-stone-200 group hover:border-emerald-300 hover:bg-emerald-50/50 transition-all cursor-pointer relative overflow-hidden"
               onClick={() => window.open(`https://www.google.com/search?q=${acupoint.name}穴+定位&tbm=isch`, '_blank')}>
            
            {/* Background Icon (Faded) */}
            <BodyIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 text-stone-200/50 pointer-events-none" />

            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 relative z-10">
               <BodyIcon className="w-8 h-8 text-stone-400 group-hover:text-emerald-500 transition-colors" />
            </div>
            <p className="text-sm text-stone-500 font-medium relative z-10">點擊搜尋 "{acupoint.name}" 圖片</p>
            <div className="flex items-center text-xs text-stone-400 mt-1 relative z-10">
              <Search className="w-3 h-3 mr-1" />
              Google Images
            </div>
          </div>

          {/* Position */}
          <div className="space-y-3">
            <div className="flex items-center text-stone-800 font-bold text-lg">
              <MapPin className="w-5 h-5 mr-2 text-emerald-600" />
              定位
            </div>
            <p className="text-stone-600 leading-relaxed pl-7">
              {acupoint.position}
            </p>
          </div>

          {/* Functions */}
          <div className="space-y-3">
            <div className="flex items-center text-stone-800 font-bold text-lg">
              <Activity className="w-5 h-5 mr-2 text-amber-500" />
              功效
            </div>
            <div className="pl-7">
              <p className="text-stone-600 leading-relaxed">
                {acupoint.functions}
              </p>
            </div>
          </div>

          {/* Indications */}
          <div className="space-y-3">
            <div className="flex items-center text-stone-800 font-bold text-lg">
              <AlertCircle className="w-5 h-5 mr-2 text-red-500" />
              主治
            </div>
             <div className="pl-7">
              <div className="flex flex-wrap gap-2">
                {acupoint.indications.split(/，|,/).map((item, idx) => (
                  <span key={idx} className="bg-stone-100 text-stone-700 px-2 py-1 rounded-md text-sm border border-stone-200">
                    {item.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
        
        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-100 text-center flex items-center justify-center gap-2">
           <BodyIcon className="w-4 h-4 text-stone-400" />
          <p className="text-xs text-stone-400">
             {acupoint.bodyPart === 'hand' ? '手部穴位' : '足部穴位'} · {acupoint.meridian} · {acupoint.description}
          </p>
        </div>

      </div>
    </div>
  );
};