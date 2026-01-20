import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

export const TeamCard = ({ member }) => {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 border-[#E2E8F0]">
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center">
          <Avatar className="h-20 w-20 mb-4 border-4 border-[#F1F5F9]">
            <AvatarImage src={member.avatar} />
            <AvatarFallback>{member.firstName[0]}</AvatarFallback>
          </Avatar>
          <h3 className="font-bold text-[#1E293B] text-lg">{member.firstName} {member.lastName}</h3>
          <p className="text-[#64748B] text-sm mb-4">{member.email}</p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <Badge 
              variant="outline" 
              className="border-[#E2E8F0] text-[#004D4D] font-medium"
            >
              {member.role}
            </Badge>
            <Badge 
               className={member.status === 'Active' 
                ? "bg-[#DCFCE7] text-[#166534] hover:bg-[#DCFCE7] border-none font-medium" 
                : "bg-[#FFEDD5] text-[#9A3412] hover:bg-[#FFEDD5] border-none font-medium"}
            >
              {member.status}
            </Badge>
          </div>

          <div className="w-full bg-[#F8FAFC] p-3 rounded-lg flex justify-between items-center">
            <span className="text-xs uppercase tracking-wider text-[#94A3B8] font-bold">Pin Number</span>
            <span className="font-mono font-bold text-[#1E293B]">{member.pin}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t border-[#F1F5F9] px-4 py-3 bg-[#FCFDFF]">
        <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 gap-2 font-semibold">
          <Eye size={16} />
          View
        </Button>
        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 gap-2 font-semibold">
          <Trash2 size={16} />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
};

export const TeamGrid = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {data.map((member) => (
        <TeamCard key={member.id} member={member} />
      ))}
    </div>
  );
};
