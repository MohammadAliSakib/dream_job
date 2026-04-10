"use client";

import Image from "next/image";

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  mode: string;
  salaryMin: number;
  salaryMax: number;
  description: string;
  requirements: string[];
  logo?: string;
  createdAt?: string;
}

interface JobCardProps {
  job: Job;
  isAdmin: boolean;
  onClick: (job: Job) => void;
  onEdit: (e: React.MouseEvent, job: Job) => void;
  onDelete: (e: React.MouseEvent, id: string) => void;
}

export default function JobCard({ job, isAdmin, onClick, onEdit, onDelete }: JobCardProps) {
  return (
    <div 
      onClick={() => onClick(job)}
      className="card group relative flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 cursor-pointer border border-transparent hover:border-slate-100"
    >
      <div className="relative flex-shrink-0 h-16 w-16 bg-slate-50 border border-slate-100 rounded-full overflow-hidden flex items-center justify-center p-2 group-hover:bg-white transition-colors">
        {job.logo ? (
          <Image src={job.logo} alt={job.company} width={64} height={64} className="object-contain" />
        ) : (
          <span className="text-xl font-bold text-[#006A4E]">{job.company.charAt(0)}</span>
        )}
      </div>

      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <h3 className="text-[18px] font-bold text-[#0F172A] group-hover:text-[#006A4E] transition-colors">
            {job.title}
          </h3>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className={`tag ${job.mode === "Remote" ? "tag-remote" : "tag-onsite"}`}>
              {job.mode}
            </span>
            <span className="tag tag-fulltime">
              {job.type}
            </span>
          </div>
        </div>
        
        <p className="text-[14px] font-medium text-slate-500 mb-4">{job.company}</p>
        
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
            BDT {job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()}
          </span>
        </div>
      </div>

      {isAdmin && (
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => onEdit(e, job)}
            className="p-2 bg-white rounded-lg shadow-md border border-slate-100 hover:text-blue-600 transition-colors"
            title="Edit Job"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
          </button>
          <button
            onClick={(e) => onDelete(e, job._id)}
            className="p-2 bg-white rounded-lg shadow-md border border-slate-100 hover:text-red-600 transition-colors"
            title="Delete Job"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
          </button>
        </div>
      )}
    </div>
  );
}
