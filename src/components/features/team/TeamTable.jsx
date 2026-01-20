import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye, Trash2, ChevronsUpDown } from 'lucide-react';

const SortableHeader = ({ children }) => (
  <div className="flex items-center gap-1.5 cursor-pointer group whitespace-nowrap">
    {children}
    <ChevronsUpDown size={12} className="text-[#94A3B8] opacity-50 group-hover:opacity-100" />
  </div>
);

export const TeamTable = ({ data }) => {
  return (
    <div className="relative">
      <Table>
        <TableHeader className="sticky top-0 bg-white z-10 shadow-[0_1px_0_0_rgba(226,232,240,1)]">
          <TableRow className="hover:bg-transparent border-none">
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>First Name</SortableHeader>
            </TableHead>
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>Last Name</SortableHeader>
            </TableHead>
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>Short Name</SortableHeader>
            </TableHead>
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>E-mail</SortableHeader>
            </TableHead>
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>Role</SortableHeader>
            </TableHead>
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>Account Type</SortableHeader>
            </TableHead>
            <TableHead className="px-4 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>Pin</SortableHeader>
            </TableHead>
            <TableHead className="px-5 py-4 font-bold text-[#004D4D] text-[13px]">
              <SortableHeader>Status</SortableHeader>
            </TableHead>
            <TableHead className="px-4 py-4 font-bold text-[#004D4D] text-[13px] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((member) => (
            <TableRow key={member.id} className="hover:bg-[#F8FAFC]/50 border-none group transition-colors">
              <TableCell className="px-5 py-3.5 text-[#475569] font-medium text-[13px]">{member.firstName}</TableCell>
              <TableCell className="px-5 py-3.5 text-[#475569] font-medium text-[13px]">{member.lastName}</TableCell>
              <TableCell className="px-5 py-3.5 text-[#475569] font-medium text-[13px]">{member.shortName}</TableCell>
              <TableCell className="px-5 py-3.5 text-[#475569] font-medium text-[13px] lowercase whitespace-nowrap">{member.email}</TableCell>
              <TableCell className="px-5 py-3.5 text-[#475569] font-medium text-[13px] truncate max-w-[100px]">
                {member.role === 'Member' ? 'Theripist' : (member.role === 'Admin' ? 'Receptionist' : 'Employee' )}
              </TableCell>
              <TableCell className="px-5 py-3.5 text-[#475569] font-medium text-[13px]">Employee</TableCell>
              <TableCell className="px-4 py-3.5 text-[#475569] font-mono font-medium text-[13px]">238343</TableCell>
              <TableCell className="px-5 py-3.5">
                <Badge 
                  className={member.status === 'Active' 
                    ? "bg-[#D1FAE5] text-[#059669] hover:bg-[#D1FAE5] border-none shadow-none font-bold px-3 py-1 rounded-full text-[11px]" 
                    : "bg-[#FFEDD5] text-[#D97706] hover:bg-[#FFEDD5] border-none shadow-none font-bold px-3 py-1 rounded-full text-[11px]"}
                >
                  {member.status === 'Active' ? 'Active' : 'Panding'}
                </Badge>
              </TableCell>
              <TableCell className="px-4 py-3.5 text-right">
                <div className="flex items-center justify-end gap-0.5">
                  <button className="p-1.5 text-[#94A3B8] hover:text-[#004D4D] transition-colors rounded-full border border-transparent hover:border-[#E2E8F0] bg-transparent hover:bg-white">
                    <Eye size={16} />
                  </button>
                  <button className="p-1.5 text-[#94A3B8] hover:text-red-500 transition-colors rounded-full border border-transparent hover:border-red-100 bg-transparent hover:bg-white">
                    <Trash2 size={16} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
