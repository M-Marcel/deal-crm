'use client';

import { useState, useCallback, DragEvent } from 'react';
import type { Deal, StageId } from '@/types';

export interface UseDragAndDropReturn {
  draggedDeal: Deal | null;
  isDragging: boolean;
  handleDragStart: (e: DragEvent<HTMLDivElement>, deal: Deal) => void;
  handleDragEnd: () => void;
  handleDragOver: (e: DragEvent<HTMLDivElement>) => void;
  handleDrop: (e: DragEvent<HTMLDivElement>, newStage: StageId) => void;
  resetDrag: () => void;
}

export const useDragAndDrop = (
  onDrop: (deal: Deal, newStage: StageId) => void
): UseDragAndDropReturn => {
  const [draggedDeal, setDraggedDeal] = useState<Deal | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleDragStart = useCallback((e: DragEvent<HTMLDivElement>, deal: Deal): void => {
    setDraggedDeal(deal);
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', deal.id.toString());
    
    if (e.currentTarget) {
      e.currentTarget.classList.add('dragging');
    }
  }, []);

  const handleDragEnd = useCallback((): void => {
    setIsDragging(false);
    document.querySelectorAll('.dragging').forEach(el => {
      el.classList.remove('dragging');
    });
  }, []);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>, newStage: StageId): void => {
    e.preventDefault();
    
    e.currentTarget.classList.remove('drag-over');
    
    if (draggedDeal && draggedDeal.stage !== newStage) {
      onDrop(draggedDeal, newStage);
    }
    
    setDraggedDeal(null);
    setIsDragging(false);
  }, [draggedDeal, onDrop]);

  const resetDrag = useCallback((): void => {
    setDraggedDeal(null);
    setIsDragging(false);
    document.querySelectorAll('.dragging, .drag-over').forEach(el => {
      el.classList.remove('dragging', 'drag-over');
    });
  }, []);

  return {
    draggedDeal,
    isDragging,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDrop,
    resetDrag
  };
};