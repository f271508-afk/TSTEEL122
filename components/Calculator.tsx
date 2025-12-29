
import React, { useState, useMemo, useEffect } from 'react';
import { SteelData, SteelType } from '../types';
import { STEEL_DATABASE } from '../constants';

const Calculator: React.FC = () => {
  const [selectedType, setSelectedType] = useState<SteelType>(SteelType.H_BEAM);
  const [selectedId, setSelectedId] = useState<string>('');

  // 維度排序邏輯
  const sortByDimensions = (a: SteelData, b: SteelData) => {
    if (a.dimensions.diameter !== b.dimensions.diameter) return (a.dimensions.diameter || 0) - (b.dimensions.diameter || 0);
    if (a.dimensions.outerDiameter !== b.dimensions.outerDiameter) return (a.dimensions.outerDiameter || 0) - (b.dimensions.outerDiameter || 0);
    if (a.dimensions.h !== b.dimensions.h) return (a.dimensions.h || 0) - (b.dimensions.h || 0);
    if (a.dimensions.b !== b.dimensions.b) return (a.dimensions.b || 0) - (b.dimensions.b || 0);
    if (a.dimensions.t1 !== b.dimensions.t1) return (a.dimensions.t1 || 0) - (b.dimensions.t1 || 0);
    return 0;
  };

  const filteredSteel = useMemo(() => {
    return STEEL_DATABASE
      .filter(s => s.type === selectedType)
      .sort(sortByDimensions);
  }, [selectedType]);

  // 初始化與連動邏輯
  useEffect(() => {
    if (filteredSteel.length > 0) {
      const currentExists = filteredSteel.some(s => s.id === selectedId);
      if (!currentExists) {
        setSelectedId(filteredSteel[0].id);
      }
    }
  }, [filteredSteel, selectedId]);

  const selectedSteel = useMemo(() => {
    return STEEL_DATABASE.find(s => s.id === selectedId) || filteredSteel[0];
  }, [selectedId, filteredSteel]);

  const handleTypeChange = (type: SteelType) => {
    setSelectedType(type);
    const firstMatch = STEEL_DATABASE
      .filter(s => s.type === type)
      .sort(sortByDimensions)[0];
    if (firstMatch) {
      setSelectedId(firstMatch.id);
    }
  };

  const isPlate = selectedType === SteelType.PLATE;

  return (
    <div className="space-y-10">
      {/* Type Selection */}
      <div className="px-4 sm:px-0">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="bg-blue-600 w-1 h-3 rounded-full"></span>
          Step 01. 選擇鋼材種類
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {Object.values(SteelType).map(type => (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`py-3 px-2 text-[13px] font-bold rounded-xl border transition-all active:scale-95 text-center leading-tight h-full flex items-center justify-center ${
                selectedType === type 
                ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200' 
                : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Specification Dropdown */}
      <div className="px-4 sm:px-0">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="bg-blue-600 w-1 h-3 rounded-full"></span>
          Step 02. 指定標準規格
        </label>
        <div className="relative group">
          <select 
            className="w-full p-5 bg-white border border-slate-200 rounded-2xl text-slate-800 text-lg font-bold focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none appearance-none cursor-pointer transition-all hover:bg-slate-50 shadow-sm"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {filteredSteel.map(s => (
              <option key={s.id} value={s.id}>
                {s.spec}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-blue-600">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-400 flex items-center gap-1.5 ml-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          目前分類共有 {filteredSteel.length} 種標準規格
        </p>
      </div>

      {/* Result Display Card */}
      <div className="relative px-2 sm:px-0 pb-4">
        <div className="p-8 sm:p-14 bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600"></div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]"></div>
          
          <div className="flex flex-col items-center text-center relative z-10">
            <span className="px-5 py-2 bg-slate-800 text-blue-400 text-[11px] font-black rounded-full border border-slate-700 uppercase tracking-[0.2em] mb-8">
              UNIT WEIGHT RESULT
            </span>
            
            {selectedSteel ? (
              <div className="animate-in fade-in zoom-in-95 duration-500">
                <h3 className="text-slate-400 text-lg font-medium mb-4 tracking-wide">{selectedType} - {selectedSteel.spec}</h3>
                <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-2 sm:gap-4">
                  <span className="text-8xl sm:text-9xl font-black text-white tabular-nums tracking-tighter drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    {selectedSteel.unitWeight.toFixed(2)}
                  </span>
                  <div className="flex flex-col items-center sm:items-start">
                    <span className="text-3xl font-bold text-blue-500 uppercase tracking-tighter">
                      {isPlate ? 'kg/m²' : 'kg/M'}
                    </span>
                    <span className="text-[10px] text-slate-600 font-bold tracking-widest mt-1">THEORETICAL</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-slate-600 font-bold italic uppercase tracking-widest">No Data Available</div>
            )}
          </div>
        </div>
        
        {/* Floating Hint */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white border border-slate-200 px-6 py-2.5 rounded-2xl shadow-lg flex items-center gap-2 whitespace-nowrap">
           <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
           <span className="text-xs font-bold text-slate-700 tracking-tight">CNS Verified Data</span>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
