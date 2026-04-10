"use client";

import { Job } from "./JobCard";
import Image from "next/image";

interface JobDetailsSidePanelProps {
  job: Job | null;
  onClose: () => void;
}

export default function JobDetailsSidePanel({ job, onClose }: JobDetailsSidePanelProps) {
  if (!job) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[110] bg-slate-900/20 backdrop-blur-[2px] animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed top-0 right-0 z-[120] h-full w-full max-w-xl bg-white shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300 ease-out p-8">
        <button 
          onClick={onClose}
          className="absolute top-6 left-6 p-2 h-10 w-10 flex items-center justify-center rounded-full hover:bg-slate-50 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        <div className="mt-12 space-y-8">
          <div className="flex items-center gap-6 pb-8 border-b">
            <div className="h-20 w-20 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center p-3">
              {job.logo ? (
                <Image src={job.logo} alt={job.company} width={80} height={80} className="object-contain" />
              ) : (
                <span className="text-3xl font-bold text-[#006A4E]">{job.company.charAt(0)}</span>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-1">{job.title}</h2>
              <p className="text-lg font-medium text-[#006A4E]">{job.company}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</span>
              <p className="text-slate-700 font-medium">{job.location}</p>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Salary</span>
              <p className="text-slate-700 font-medium">BDT {job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()}</p>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Job Type</span>
              <p className="text-slate-700 font-medium">{job.type}</p>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Work Mode</span>
              <p className="text-slate-700 font-medium">{job.mode}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#0F172A]">Job Description</h3>
            <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
              {job.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#0F172A]">Requirements</h3>
            <ul className="space-y-3">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex gap-3 text-slate-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#006A4E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 flex-shrink-0">
                    <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                  </svg>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 border-t sticky bottom-0 bg-white pb-6">
            <button className="w-full btn-primary h-14 text-lg">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
