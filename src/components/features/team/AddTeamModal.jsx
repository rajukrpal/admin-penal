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

export const AddTeamModal = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] border-none shadow-2xl rounded-2xl p-0 overflow-hidden">
        <DialogHeader className="p-6 bg-[#004D4D] text-white">
          <DialogTitle className="text-xl font-bold">Add New Team Member</DialogTitle>
        </DialogHeader>
        
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">First Name</Label>
              <Input placeholder="Enter first name" className="focus-visible:ring-[#004D4D]" />
            </div>
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Last Name</Label>
              <Input placeholder="Enter last name" className="focus-visible:ring-[#004D4D]" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[#64748B] font-semibold">Email Address</Label>
            <Input type="email" placeholder="email@example.com" className="focus-visible:ring-[#004D4D]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Role</Label>
              <Select>
                <SelectTrigger className="w-full focus:ring-[#004D4D]">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="superadmin">Super Admin</SelectItem>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[#64748B] font-semibold">Account Type</Label>
              <Select>
                <SelectTrigger className="w-full focus:ring-[#004D4D]">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[#64748B] font-semibold">Pin Number (4 Digits)</Label>
            <Input maxLength={4} placeholder="e.g. 1234" className="focus-visible:ring-[#004D4D]" />
          </div>
        </div>

        <DialogFooter className="p-6 bg-[#F8FAFC] gap-3">
          <Button 
            variant="outline" 
            className="px-6 border-[#E2E8F0] text-[#64748B] font-bold"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button 
            className="px-6 bg-[#004D4D] hover:bg-[#003838] text-white font-bold"
            onClick={() => onOpenChange(false)}
          >
            Create Member
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
