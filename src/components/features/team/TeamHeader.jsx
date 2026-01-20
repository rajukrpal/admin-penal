import React, { useState } from 'react';
import { Search, List, Grid2X2, Filter, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from '@/lib/utils';

export const TeamHeader = ({ view, setView, onAddTeam }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center justify-between gap-3 mb-5">
      <div className="relative flex-1 max-w-[340px]">
        <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
        <Input 
          placeholder="Search" 
          className="pr-12 h-11 bg-white border border-[#E2E8F0] rounded-full text-base shadow-none focus-visible:ring-[#004D4D] focus:border-[#004D4D] pl-6"
        />
      </div>

      <div className="flex items-center gap-3">
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button 
              variant="outline" 
              className="h-11 px-5 border-[#E2E8F0] text-[#1E293B] hover:text-[#004D4D] gap-2 rounded-full text-base shadow-none font-medium"
            >
              <Filter size={18} />
              Filter
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[450px] p-0 border-none shadow-2xl rounded-[24px] overflow-hidden bg-white mt-1" align="end">
            <div className="p-5">
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-xl font-bold text-[#1E293B]">Filter</h3>
                <Button 
                  variant="ghost" 
                  className="bg-[#FFF1F1] text-[13px] text-[#FF5B5B] hover:bg-[#FFE4E4] hover:text-[#FF5B5B] rounded-full px-5 h-8 font-bold"
                >
                  Clear All
                </Button>
              </div>
              
              <div className="h-px bg-[#F1F5F9] w-[calc(100%+40px)] -ml-5 mb-6" />

              <div className="space-y-5 px-1">
                <div className="grid grid-cols-2 gap-x-5 gap-y-5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-bold text-[#1E293B]">First Name</Label>
                      <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                    </div>
                    <Input placeholder="Jane" className="h-11 rounded-xl border-[#E2E8F0] focus-visible:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-bold text-[#1E293B]">Last Name</Label>
                      <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                    </div>
                    <Input placeholder="Cooper" className="h-11 rounded-xl border-[#E2E8F0] focus-visible:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-sm font-bold text-[#1E293B]">Nick Name</Label>
                    <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                  </div>
                  <Input placeholder="Jane" className="h-11 rounded-xl border-[#E2E8F0] focus-visible:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-sm font-bold text-[#1E293B]">E-mail</Label>
                    <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                  </div>
                  <Input placeholder="janecooper@gmail.com" className="h-11 rounded-xl border-[#E2E8F0] focus-visible:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50" />
                </div>

                <div className="grid grid-cols-2 gap-x-5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-bold text-[#1E293B]">Role</Label>
                      <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                    </div>
                    <Select>
                      <SelectTrigger className="h-11 rounded-xl border-[#E2E8F0] focus:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50">
                        <SelectValue placeholder="Receptionist" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-[#E2E8F0]">
                        <SelectItem value="receptionist">Receptionist</SelectItem>
                        <SelectItem value="therapist">Therapist</SelectItem>
                        <SelectItem value="employee">Employee</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-bold text-[#1E293B]">Account Type</Label>
                      <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                    </div>
                    <Select>
                      <SelectTrigger className="h-11 rounded-xl border-[#E2E8F0] focus:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50">
                        <SelectValue placeholder="Employee" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-[#E2E8F0]">
                        <SelectItem value="employee">Employee</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-bold text-[#1E293B]">Pin</Label>
                      <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                    </div>
                    <Input placeholder="238343" className="h-11 rounded-xl border-[#E2E8F0] focus-visible:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-bold text-[#1E293B]">Status</Label>
                      <button className="text-[13px] font-bold text-[#006E6E] hover:underline">Reset</button>
                    </div>
                    <Select>
                      <SelectTrigger className="h-11 rounded-xl border-[#E2E8F0] focus:ring-0 focus:border-[#004D4D] bg-[#F8FAFC]/50">
                        <SelectValue placeholder="Active" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-[#E2E8F0]">
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mt-8">
                <Button 
                  variant="outline" 
                  onClick={() => setIsOpen(false)}
                  className="flex-1 h-12 rounded-full border-[#006E6E] text-[#006E6E] font-bold text-base hover:bg-teal-50"
                >
                  Close
                </Button>
                <Button 
                  onClick={() => setIsOpen(false)}
                  className="flex-1 h-12 rounded-full bg-[#004D4D] hover:bg-[#003d3d] text-white font-bold text-base shadow-sm"
                >
                  Apply
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex items-center bg-[#F1F5F9] border border-[#D1D1D1] rounded-full p-1 h-11">
          <button 
            onClick={() => setView('list')}
            className={cn(
              "w-9 h-9 flex items-center justify-center rounded-full transition-all",
              view === 'list' ? "bg-white text-[#004D4D] shadow-sm border border-blue-200" : "text-[#94A3B8]"
            )}
          >
            <List size={18} />
          </button>
          <button 
            onClick={() => setView('grid')}
            className={cn(
              "w-9 h-9 flex items-center justify-center rounded-full transition-all",
              view === 'grid' ? "bg-white text-[#004D4D] shadow-sm border border-blue-200" : "text-[#94A3B8]"
            )}
          >
            <Grid2X2 size={18} />
          </button>
        </div>

        <Button 
          onClick={onAddTeam}
          className="h-11 px-6 bg-[#004D4D] hover:bg-[#003d3d] text-white gap-2 rounded-full text-base font-bold shadow-sm transition-all"
        >
          <Plus size={20} />
          Add Team
        </Button>
      </div>
    </div>
  );
};
