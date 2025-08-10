("use client");

import type { Deal, Stage } from "@/types";
import { Calendar, DollarSign, User } from "lucide-react";
import React, { DragEvent } from "react";

interface DealCardProps {
  deal: Deal;
  onDragStart: (e: DragEvent<HTMLDivElement>, deal: Deal) => void;
  stages: Stage[];
}

export const DealCard: React.FC<DealCardProps> = ({
  deal,
  onDragStart,
  stages,
}) => {
  const stageInfo = stages.find((s) => s.id === deal.stage);

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, deal)}
      className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-move border border-gray-100 hover:border-gray-200 group"
      role="button"
      tabIndex={0}
      aria-label={`Deal: ${deal.title} for ${
        deal.company
      }, value $${deal.value.toLocaleString()}`}
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
          {deal.title}
        </h4>
        <div
          className={`w-3 h-3 rounded-full bg-gradient-to-r ${stageInfo?.color} opacity-60 group-hover:opacity-100 transition-opacity`}
          aria-label={`Stage: ${stageInfo?.name}`}
        ></div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-blue-500" aria-hidden="true" />
          <span>{deal.company}</span>
        </div>

        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-green-500" aria-hidden="true" />
          <span className="font-semibold">${deal.value.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-orange-500" aria-hidden="true" />
          <span>{deal.date}</span>
        </div>

        {deal.contact && (
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center"
              aria-label={`Contact: ${deal.contact}`}
            >
              <span className="text-xs text-white font-bold">
                {deal.contact.charAt(0)}
              </span>
            </div>
            <span>{deal.contact}</span>
          </div>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${stageInfo?.color} text-white shadow-sm`}
          >
            {stageInfo?.name}
          </span>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <div
              className="w-2 h-2 bg-gray-300 rounded-full animate-pulse"
              aria-hidden="true"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
