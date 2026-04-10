"use client";

import Link from "next/link";
import { useState } from "react";

interface HeaderProps {
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
  onPostJob: () => void;
}

export default function Header({ isAdmin, setIsAdmin, onPostJob }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#006A4E] text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <Link href="/" className="text-xl font-bold tracking-tight text-[#0F172A]">
            BD Jobs <span className="text-[#006A4E]">Pro</span>
          </Link>
        </div>

        <nav className="flex items-center gap-4">
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-[#006A4E] sm:block"
          >
            {isAdmin ? "Switch to User View" : "Admin Demo Mode"}
          </button>
          
          <button
            onClick={onPostJob}
            className="flex items-center gap-2 rounded-lg bg-[#006A4E] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#00563F] hover:shadow-lg active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Post a Job
          </button>
        </nav>
      </div>
    </header>
  );
}
