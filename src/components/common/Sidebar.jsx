import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  ShieldCheck, 
  Building2,
  ChevronDown,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SidebarItem = ({ icon: Icon, label, active, hasSubmenu, isOpen, onClick, isSubitem }) => {
  return (
    <div className="w-full px-3 mb-0.5">
      <button
        onClick={onClick}
        className={cn(
          "flex items-center justify-between w-full px-3 py-2 text-[14px] transition-all duration-200 rounded-lg group",
          active 
            ? "bg-white text-[#004D4D] border border-[#004D4D] font-bold shadow-sm" 
            : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#004D4D]",
          isSubitem && "pl-10 py-1.5"
        )}
      >
        <div className="flex items-center gap-2.5">
          {Icon && <Icon size={16} className={cn(active ? "text-[#004D4D]" : "text-[#64748B] group-hover:text-[#004D4D]")} />}
          <span>{label}</span>
        </div>
        {hasSubmenu && (
          <div className={cn(active ? "text-[#004D4D]" : "text-[#64748B]")}>
             {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </div>
        )}
      </button>
    </div>
  );
};

export const Sidebar = () => {
  const [openSubmenu, setOpenSubmenu] = useState('team');

  return (
    <div className="relative w-full h-full bg-white rounded-[32px] shadow-sm flex flex-col border-none z-50 py-6">
      {/* Sidebar Toggle Icon - Compact position */}
      <button className="absolute -right-[10px] top-8 w-5 h-5 bg-white border border-[#E2E8F0] rounded-full flex items-center justify-center text-[#004D4D] shadow-sm hover:shadow-md transition-all z-[60]">
        <ChevronLeft size={12} strokeWidth={3} />
      </button>

      <div className="px-8 mb-8">
        <h1 className="text-[28px] font-black text-[#004D4D] tracking-tighter cursor-default">moonpod</h1>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <SidebarItem icon={LayoutDashboard} label="Dashboard" />
        
        <SidebarItem 
          icon={Users} 
          label="Team & Clients" 
          hasSubmenu 
          isOpen={openSubmenu === 'team'} 
          onClick={() => setOpenSubmenu(openSubmenu === 'team' ? '' : 'team')}
        />
        
        {openSubmenu === 'team' && (
          <div className="mb-1">
            <SidebarItem label="Team" active isSubitem />
            <SidebarItem label="Clients" isSubitem />
          </div>
        )}

        <SidebarItem icon={Briefcase} label="Operations" hasSubmenu />
        <SidebarItem icon={ShieldCheck} label="Team Management" hasSubmenu />
        <SidebarItem icon={Building2} label="Business Settings" />
      </div>
    </div>
  );
};
