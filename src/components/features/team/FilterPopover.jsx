import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from 'lucide-react';

export const FilterPopover = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden border-none shadow-2xl rounded-2xl">
        <DialogHeader className="p-6 bg-[#004D4D] text-white">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold">Filters</DialogTitle>
          </div>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">First Name</Label>
              <Input placeholder="Type here" className="focus-visible:ring-[#004D4D]" />
              <button className="text-xs text-red-500 font-medium px-1">Reset</button>
            </div>
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Last Name</Label>
              <Input placeholder="Type here" className="focus-visible:ring-[#004D4D]" />
              <button className="text-xs text-red-500 font-medium px-1">Reset</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Nick Name</Label>
              <Input placeholder="Type here" className="focus-visible:ring-[#004D4D]" />
              <button className="text-xs text-red-500 font-medium px-1">Reset</button>
            </div>
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">E-mail</Label>
              <Input placeholder="Type here" className="focus-visible:ring-[#004D4D]" />
              <button className="text-xs text-red-500 font-medium px-1">Reset</button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[#64748B] font-semibold">Role</Label>
            <div className="flex items-center gap-2">
              <Select>
                <SelectTrigger className="w-full focus:ring-[#004D4D]">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
              <button className="text-xs text-red-500 font-medium whitespace-nowrap">Reset</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Account Type</Label>
              <Select>
                <SelectTrigger className="w-full focus:ring-[#004D4D]">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Status</Label>
              <Select>
                <SelectTrigger className="w-full focus:ring-[#004D4D]">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter className="p-6 bg-[#F8FAFC] flex sm:justify-between items-center gap-4">
          <Button 
            variant="ghost" 
            className="text-[#64748B] hover:text-red-500 font-bold"
            onClick={() => onOpenChange(false)}
          >
            Clear All
          </Button>
          <div className="flex gap-3">
             <Button 
              variant="outline" 
              className="px-6 font-bold text-[#64748B] border-[#E2E8F0]"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button 
              className="px-6 bg-[#004D4D] hover:bg-[#003838] text-white font-bold"
              onClick={() => onOpenChange(false)}
            >
              Apply
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
