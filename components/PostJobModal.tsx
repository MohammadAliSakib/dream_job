"use client";

import { useState, useEffect } from "react";
import { Job } from "./JobCard";

interface PostJobModalProps {
  job?: Job; // If provided, we are in Edit mode
  onClose: () => void;
  onSubmit: (jobData: Partial<Job>) => Promise<void>;
}

export default function PostJobModal({ job, onClose, onSubmit }: PostJobModalProps) {
  const [formData, setFormData] = useState<Partial<Job>>({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    mode: "Remote",
    salaryMin: 50000,
    salaryMax: 100000,
    description: "",
    requirements: [""],
    logo: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (job) {
      setFormData(job);
    }
  }, [job]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name.startsWith("salary") ? parseInt(value) || 0 : value,
    }));
  };

  const handleRequirementChange = (index: number, value: string) => {
    const updated = [...(formData.requirements || [])];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, requirements: updated }));
  };

  const addRequirement = () => {
    setFormData((prev) => ({
      ...prev,
      requirements: [...(prev.requirements || []), ""],
    }));
  };

  const removeRequirement = (index: number) => {
    const updated = (formData.requirements || []).filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, requirements: updated }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-200 my-auto">
        <div className="flex items-center justify-between border-b p-6">
          <h2 className="text-2xl font-bold text-[#0F172A]">
            {job ? "Edit Job Listing" : "Post New Job"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Job Title</label>
              <input
                required
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Senior Frontend Developer"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Company Name</label>
              <input
                required
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g., Tech Solutions BD"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Location</label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Dhaka, Bangladesh"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Logo URL (Optional)</label>
              <input
                name="logo"
                value={formData.logo}
                onChange={handleChange}
                placeholder="https://example.com/logo.png"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Job Type</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Work Mode</label>
              <select name="mode" value={formData.mode} onChange={handleChange}>
                <option value="Remote">Remote</option>
                <option value="Onsite">Onsite</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Min Salary (BDT)</label>
              <input
                type="number"
                name="salaryMin"
                value={formData.salaryMin}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Max Salary (BDT)</label>
              <input
                type="number"
                name="salaryMax"
                value={formData.salaryMax}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Job Description</label>
            <textarea
              required
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the job role and responsibilities..."
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-700 flex justify-between items-center">
              Requirements
              <button
                type="button"
                onClick={addRequirement}
                className="text-xs text-[#006A4E] hover:underline"
              >
                + Add More
              </button>
            </label>
            {formData.requirements?.map((req, index) => (
              <div key={index} className="flex gap-2">
                <input
                  required
                  value={req}
                  onChange={(e) => handleRequirementChange(index, e.target.value)}
                  placeholder="e.g., 5+ years of experience with React"
                />
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeRequirement(index)}
                    className="p-2 text-slate-400 hover:text-red-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg border border-slate-200 font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              disabled={isLoading}
              type="submit"
              className="btn-primary flex items-center gap-2"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : null}
              {job ? "Update Job" : "Post Job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
