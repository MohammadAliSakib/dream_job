"use client";

import { useState } from "react";

interface FilterSidebarProps {
  onFilterChange: (filters: any) => void;
}

export default function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [workMode, setWorkMode] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 200000]);

  const handleWorkModeChange = (mode: string) => {
    const updated = workMode.includes(mode)
      ? workMode.filter((m) => m !== mode)
      : [...workMode, mode];
    setWorkMode(updated);
    onFilterChange({ workMode: updated, salaryRange });
  };

  return (
    <aside className="w-full lg:w-64 flex flex-col gap-8 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm h-fit">
      <div>
        <h3 className="text-lg font-bold text-[#0F172A] mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#006A4E]">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          Filters
        </h3>
        
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Work Mode</h4>
          <div className="space-y-3">
            {["Remote", "Onsite", "Hybrid"].map((mode) => (
              <label key={mode} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={workMode.includes(mode)}
                  onChange={() => handleWorkModeChange(mode)}
                  className="w-5 h-5 rounded border-slate-300 text-[#006A4E] focus:ring-[#006A4E]/20"
                />
                <span className="text-slate-600 group-hover:text-[#006A4E] transition-colors">{mode}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Salary Range (BDT)</h4>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="200000"
            step="5000"
            value={salaryRange[1]}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setSalaryRange([0, val]);
              onFilterChange({ workMode, salaryRange: [0, val] });
            }}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#006A4E]"
          />
          <div className="flex items-center justify-between text-sm font-medium text-slate-600">
            <span>0</span>
            <span className="bg-[#DCFCE7] text-[#15803D] px-2 py-1 rounded">Up to {salaryRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          setWorkMode([]);
          setSalaryRange([0, 200000]);
          onFilterChange({ workMode: [], salaryRange: [0, 200000] });
        }}
        className="text-sm text-slate-500 hover:text-[#006A4E] text-center font-medium transition-colors"
      >
        Clear all filters
      </button>
    </aside>
  );
}
