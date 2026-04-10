"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterSidebar from "@/components/FilterSidebar";
import JobCard, { Job } from "@/components/JobCard";
import JobDetailsSidePanel from "@/components/JobDetailsSidePanel";
import PostJobModal from "@/components/PostJobModal";

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState<"title" | "company">("title");
  const [filters, setFilters] = useState({ workMode: [] as string[], salaryRange: [0, 200000] as [number, number] });
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch jobs on mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      if (Array.isArray(data)) {
        setJobs(data);
        setFilteredJobs(data);
      }
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter Logic
  useEffect(() => {
    let result = [...jobs];

    // Search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((job) => 
        searchType === "title" 
          ? job.title.toLowerCase().includes(term)
          : job.company.toLowerCase().includes(term)
      );
    }

    // Work Mode Filter
    if (filters.workMode.length > 0) {
      result = result.filter((job) => filters.workMode.includes(job.mode));
    }

    // Salary Filter
    result = result.filter((job) => 
      job.salaryMax >= filters.salaryRange[0] && job.salaryMin <= filters.salaryRange[1]
    );

    setFilteredJobs(result);
  }, [jobs, searchTerm, searchType, filters]);

  const handleSearch = (query: string, type: "title" | "company") => {
    setSearchTerm(query);
    setSearchType(type);
  };

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  const handleCreateOrUpdateJob = async (jobData: Partial<Job>) => {
    const isUpdate = !!editingJob;
    const url = isUpdate ? `/api/jobs/${editingJob?._id}` : "/api/jobs";
    const method = isUpdate ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jobData),
    });

    if (res.ok) {
      fetchJobs();
      setEditingJob(undefined);
    }
  };

  const handleDeleteJob = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this job?")) {
      const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" });
      if (res.ok) fetchJobs();
    }
  };

  const handleEditJob = (e: React.MouseEvent, job: Job) => {
    e.stopPropagation();
    setEditingJob(job);
    setIsPostModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        onPostJob={() => {
          setEditingJob(undefined);
          setIsPostModalOpen(true);
        }} 
      />
      
      <main className="flex-1">
        <Hero onSearch={handleSearch} />
        
        <div className="container mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <FilterSidebar onFilterChange={handleFilterChange} />
            
            {/* Feed */}
            <div className="flex-1 space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#0F172A]">
                  {isLoading ? "Searching jobs..." : `${filteredJobs.length} Jobs Found`}
                </h2>
                {isAdmin && (
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Admin Dashboard Mode
                  </span>
                )}
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 bg-white rounded-2xl animate-pulse border border-slate-100" />
                  ))}
                </div>
              ) : filteredJobs.length > 0 ? (
                <div className="space-y-4">
                  {filteredJobs.map((job) => (
                    <JobCard 
                      key={job._id}
                      job={job}
                      isAdmin={isAdmin}
                      onClick={setSelectedJob}
                      onEdit={handleEditJob}
                      onDelete={handleDeleteJob}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A]">No jobs found</h3>
                  <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Overlays */}
      <JobDetailsSidePanel 
        job={selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />
      
      {isPostModalOpen && (
        <PostJobModal 
          job={editingJob}
          onClose={() => {
            setIsPostModalOpen(false);
            setEditingJob(undefined);
          }}
          onSubmit={handleCreateOrUpdateJob}
        />
      )}

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <p className="text-slate-500 text-sm">
            &copy; 2026 BD Jobs Pro. All rights reserved. Designed for the professionals of Bangladesh.
          </p>
        </div>
      </footer>
    </div>
  );
}
