"use client";

import {
  DollarSign,
  Plus,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useRef, useState } from "react";

import { AddDealForm, DealCard } from "@/components";
import { useConfetti, useDeals, useDragAndDrop } from "@/hooks";
import type { Deal, StageId } from "@/types";
import { STAGES } from "@/utils/constants";

export default function DealsCRMPage() {
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const confettiRef = useRef<HTMLDivElement>(null);

  const { deals, addDeal, updateDealStage, getStatistics } = useDeals();
  const { confetti, triggerConfetti } = useConfetti();
  const { handleDragStart, handleDragOver, handleDrop } = useDragAndDrop(
    (deal: Deal, newStage: StageId) => {
      updateDealStage(deal.id, newStage);
      if (newStage === "won") {
        triggerConfetti();
      }
    }
  );

  const handleAddDeal = (
    dealData: Omit<Deal, "id" | "stage" | "date">
  ): void => {
    addDeal(dealData);
    setShowAddForm(false);
  };

  const statistics = getStatistics();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      {/* Confetti Animation */}
      {confetti.length > 0 && (
        <div
          className="fixed inset-0 pointer-events-none z-50"
          ref={confettiRef}
        >
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-2 h-2 animate-confetti"
              style={{
                left: `${piece.left}%`,
                backgroundColor: piece.color,
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 backdrop-blur-sm bg-opacity-95 mx-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Deals CRM
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your sales pipeline with style
              </p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add Deal
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Total Pipeline</p>
                  <p className="text-2xl font-bold">
                    ${statistics.totalValue.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Won Deals</p>
                  <p className="text-2xl font-bold">
                    ${statistics.wonValue.toLocaleString()}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100">Lost Deals</p>
                  <p className="text-2xl font-bold">
                    ${statistics.lostValue.toLocaleString()}
                  </p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Conversion Rate</p>
                  <p className="text-2xl font-bold">
                    {statistics.conversionRate.toFixed(1)}%
                  </p>
                </div>
                <Sparkles className="w-8 h-8 text-purple-200" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="w-full">
        <div className="overflow-x-auto pb-6">
          <div className="flex gap-6 min-w-max px-4">
            {STAGES.map((stage) => {
              const stageDeals = deals.filter(
                (deal) => deal.stage === stage.id
              );
              const StageIcon = stage.icon;

              return (
                <div
                  key={stage.id}
                  className="bg-white rounded-2xl shadow-xl p-4 min-h-96 w-80 flex-shrink-0 backdrop-blur-sm bg-opacity-95"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, stage.id)}
                >
                  <div
                    className={`bg-gradient-to-r ${stage.color} rounded-xl p-4 mb-4 text-white shadow-lg`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <StageIcon className="w-5 h-5" />
                        <h3 className="font-semibold whitespace-nowrap">
                          {stage.name}
                        </h3>
                      </div>
                      <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-sm font-bold">
                        {stageDeals.length}
                      </span>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm opacity-90">
                        $
                        {stageDeals
                          .reduce((sum, deal) => sum + deal.value, 0)
                          .toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                    {stageDeals.map((deal) => (
                      <DealCard
                        key={deal.id}
                        deal={deal}
                        onDragStart={handleDragStart}
                        stages={STAGES}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showAddForm && (
        <AddDealForm
          onSubmit={handleAddDeal}
          onClose={() => setShowAddForm(false)}
        />
      )}

      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(-100vh) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
          }
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0.3) rotate(-10deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.05) rotate(2deg);
          }
          70% {
            transform: scale(0.9) rotate(-1deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        .animate-confetti {
          animation: confetti linear forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
