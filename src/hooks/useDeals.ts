'use client';

import { useState, useCallback, useMemo } from 'react';
import type { Deal, StageId, DealFormData } from '@/types';
import { useLocalStorage } from './useLocalStorage';

const initialDeals: Deal[] = [
  { id: 1, title: 'Enterprise Software License', company: 'TechCorp Inc.', value: 125000, stage: 'qualified', date: '2025-08-15', contact: 'John Smith' },
  { id: 2, title: 'Marketing Campaign', company: 'StartupXYZ', value: 45000, stage: 'proposal', date: '2025-08-20', contact: 'Sarah Johnson' },
  { id: 3, title: 'Cloud Migration', company: 'MegaCorp Ltd.', value: 200000, stage: 'negotiation', date: '2025-08-10', contact: 'Mike Chen' },
  { id: 4, title: 'Mobile App Development', company: 'InnovateNow', value: 80000, stage: 'prospect', date: '2025-08-25', contact: 'Emily Davis' },
  { id: 5, title: 'Data Analytics Platform', company: 'DataFirst', value: 150000, stage: 'won', date: '2025-08-05', contact: 'Alex Rodriguez' },
  { id: 6, title: 'Website Redesign', company: 'OldSchool Co.', value: 25000, stage: 'lost', date: '2025-08-01', contact: 'Tom Wilson' }
];

export interface UseDealsReturn {
  deals: Deal[];
  addDeal: (dealData: DealFormData) => void;
  updateDealStage: (dealId: number, newStage: StageId) => void;
  deleteDeal: (dealId: number) => void;
  getStatistics: () => {
    totalValue: number;
    wonValue: number;
    lostValue: number;
    totalDeals: number;
    conversionRate: number;
  };
}

export const useDeals = (): UseDealsReturn => {
  const [deals, setDeals] = useLocalStorage<Deal[]>('crm-deals', initialDeals);

  const addDeal = useCallback((dealData: DealFormData): void => {
    const newDeal: Deal = {
      id: Date.now(),
      ...dealData,
      stage: 'prospect',
      date: new Date().toISOString().split('T')[0]
    };
    setDeals(prev => [...prev, newDeal]);
  }, [setDeals]);

  const updateDealStage = useCallback((dealId: number, newStage: StageId): void => {
    setDeals(prev => prev.map(deal => 
      deal.id === dealId ? { ...deal, stage: newStage } : deal
    ));
  }, [setDeals]);

  const deleteDeal = useCallback((dealId: number): void => {
    setDeals(prev => prev.filter(deal => deal.id !== dealId));
  }, [setDeals]);

  const getStatistics = useMemo(() => {
    return () => {
      const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0);
      const wonValue = deals.filter(d => d.stage === 'won').reduce((sum, deal) => sum + deal.value, 0);
      const lostValue = deals.filter(d => d.stage === 'lost').reduce((sum, deal) => sum + deal.value, 0);
      const wonDeals = deals.filter(d => d.stage === 'won').length;
      const closedDeals = deals.filter(d => d.stage === 'won' || d.stage === 'lost').length;
      const conversionRate = closedDeals > 0 ? (wonDeals / closedDeals) * 100 : 0;

      return {
        totalValue,
        wonValue,
        lostValue,
        totalDeals: deals.length,
        conversionRate
      };
    };
  }, [deals]);

  return {
    deals,
    addDeal,
    updateDealStage,
    deleteDeal,
    getStatistics
  };
};