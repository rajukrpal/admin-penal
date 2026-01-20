import React from 'react';
import { Bell, User, Building, Lock, LogOut, Sun, Moon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Header = () => {
  return (
    <div className="flex items-center justify-between w-full h-14 px-4">
      {/* Page Title - Smaller font */}
      <h1 className="text-[24px] font-bold text-[#1E293B] flex-1 text-center">Team</h1>

      <div className="flex items-center gap-3">
        {/* Toggle - More compact */}
        <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-full border border-[#D1D1D1]">
          <button className="w-7 h-7 flex items-center justify-center bg-white rounded-full shadow-sm text-[#004D4D] border border-blue-100">
            <Sun size={15} />
          </button>
          <button className="w-7 h-7 flex items-center justify-center text-[#94A3B8]">
            <Moon size={15} />
          </button>
        </div>

        {/* Notifications - Smaller */}
        <button className="w-9 h-9 flex items-center justify-center bg-[#F1F5F9] border border-blue-100 rounded-full text-[#1E293B] hover:bg-slate-50 transition-colors">
          <Bell size={18} />
        </button>

        {/* User Profile - Streamlined */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2.5 bg-white px-3 py-1.5 rounded-full border border-[#D1D1D1] cursor-pointer hover:shadow-sm transition-all h-9">
              <Avatar className="h-6 w-6">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>JC</AvatarFallback>
              </Avatar>
              <span className="text-xs font-bold text-[#1E293B] hidden sm:inline">Jane Cooper</span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[180px] mt-2 rounded-xl p-1.5 border-[#D1D1D1] shadow-lg">
            <DropdownMenuItem className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer text-[#1E293B] text-sm font-medium">
              <User size={16} className="text-[#004D4D]" />
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer text-[#1E293B] text-sm font-medium">
              <Building size={16} className="text-[#004D4D]" />
              Change Company
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer text-[#1E293B] text-sm font-medium">
              <Lock size={16} className="text-[#004D4D]" />
              Change Password
            </DropdownMenuItem>
            <div className="h-px bg-[#F1F5F9] my-1 mx-1.5"></div>
            <DropdownMenuItem className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer text-red-500 text-sm font-bold">
              <LogOut size={16} className="text-red-500" />
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
