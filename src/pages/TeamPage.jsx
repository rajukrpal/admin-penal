import React, { useState } from 'react';
import { TeamHeader } from '@/components/features/team/TeamHeader';
import { TeamTable } from '@/components/features/team/TeamTable';
import { TeamGrid } from '@/components/features/team/TeamGrid';
import { TEAM_MEMBERS } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { AddTeamModal } from '@/components/features/team/AddTeamModal';

const TeamPage = () => {
  const [view, setView] = useState('list');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  const itemsPerPage = 30;
  const totalItems = TEAM_MEMBERS.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = TEAM_MEMBERS.slice(startIndex, startIndex + itemsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header Area */}
      <div className="shrink-0">
        <TeamHeader 
          view={view} 
          setView={setView} 
          onFilterClick={() => setIsFilterOpen(true)}
          onAddTeam={() => setIsAddModalOpen(true)}
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar pr-1">
        {view === 'list' ? (
          <TeamTable data={currentData} />
        ) : (
          <TeamGrid data={currentData} />
        )}
      </div>

      {/* Pagination - Smaller height & font */}
      <div className="shrink-0 mt-4 flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
        <div className="text-lg font-bold text-[#1E293B]">
          {startIndex + 1} - {Math.min(startIndex + itemsPerPage, totalItems)} 
          <span className="text-[#64748B] font-medium text-base ml-1.5">
            of {totalItems} results
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="h-10 px-6 text-[#94A3B8] font-bold text-base rounded-xl hover:bg-slate-50 disabled:opacity-30"
          >
            Previous
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="h-10 px-8 border-[#004D4D] text-[#004D4D] font-bold text-base rounded-xl hover:bg-[#004D4D]/5 shadow-none disabled:opacity-30"
          >
            Next
          </Button>
        </div>
      </div>

      <AddTeamModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
};

export default TeamPage;
