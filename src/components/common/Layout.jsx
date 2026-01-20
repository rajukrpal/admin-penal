import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-[#E9E9E9] p-4 gap-4 font-sans overflow-hidden box-border relative">
      {/* Mobile Toggle - Now positioned at the top left as requested */}
      <Button 
        variant="ghost" 
        size="icon" 
        className="lg:hidden fixed top-6 left-6 bg-[#004D4D] text-white shadow-lg rounded-full z-[100] h-11 w-11 hover:bg-[#003d3d] transition-all"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
      </Button>

      {/* Sidebar - Desktop */}
      <div className="hidden lg:block w-[260px] shrink-0 h-full">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Page Header */}
        <div className="shrink-0 mb-2 pl-12 lg:pl-0"> {/* Extra padding on mobile to not overlap with menu button */}
          <Header />
        </div>

        {/* Content Card container */}
        <div className="flex-1 bg-white rounded-[32px] shadow-sm flex flex-col overflow-hidden p-6 border border-white min-h-0">
          {children}
        </div>

        {/* Copyright */}
        <div className="shrink-0 py-2 text-center">
          <p className="text-[10px] text-[#64748B] font-medium opacity-80">
            Copyright © 2025 moonpod. All rights reserved.
          </p>
        </div>
      </div>

      {/* Mobile Sidebar overlay */}
      {isSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80] lg:hidden" onClick={() => setIsSidebarOpen(false)} />
          <div className="fixed left-4 top-4 bottom-4 z-[90] lg:hidden w-[260px] animate-in slide-in-from-left duration-300">
             <Sidebar />
          </div>
        </>
      )}
    </div>
  );
};
