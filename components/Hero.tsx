"use client";

import { useState } from "react";

interface HeroProps {
  onSearch: (query: string, type: "title" | "company") => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState<"title" | "company">("title");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, searchType);
  };

  return (
    <section className="bg-white py-12 md:py-20 border-b">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] mb-6 tracking-tight">
          Find your <span className="text-[#006A4E]">Dream Job</span> in Bangladesh
        </h1>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          Connect with the best companies and explore thousands of opportunities tailored just for you.
        </p>

        <div className="max-w-4xl mx-auto">
          <form 
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row gap-2 bg-white p-2 rounded-2xl shadow-xl border border-slate-100"
          >
            <div className="flex-1 flex items-center px-4 gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchType === "title" ? "Search by Job Title..." : "Search by Company Name..."}
                className="border-none focus:ring-0 text-slate-700 placeholder:text-slate-400 py-4 w-full"
              />
            </div>

            <div className="flex items-center gap-1 border-l border-slate-100 px-2">
              <button
                type="button"
                onClick={() => setSearchType("title")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  searchType === "title" 
                    ? "bg-[#006A4E] text-white" 
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                Job Title
              </button>
              <button
                type="button"
                onClick={() => setSearchType("company")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  searchType === "company" 
                    ? "bg-[#006A4E] text-white" 
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                Company
              </button>
            </div>

            <button
              type="submit"
              className="bg-[#006A4E] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#00563F] transition-all shadow-md active:scale-95"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
