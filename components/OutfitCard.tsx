import React from 'react';
import { OutfitGeneration } from '../types';

interface OutfitCardProps {
  outfit: OutfitGeneration;
  onEdit: (outfit: OutfitGeneration) => void;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({ outfit, onEdit }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden flex flex-col h-full transition-transform hover:shadow-md">
      <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
        <h3 className="font-serif text-xl font-bold text-stone-800">{outfit.category}</h3>
        {outfit.loading && (
           <span className="text-xs font-mono uppercase text-stone-400 animate-pulse">搭配生成中...</span>
        )}
      </div>

      <div className="relative aspect-[3/4] bg-stone-100 w-full group">
        {outfit.loading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-stone-300 border-t-stone-800 rounded-full animate-spin"></div>
          </div>
        ) : outfit.error ? (
          <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-red-400 text-sm">
            {outfit.error}
          </div>
        ) : outfit.imageUrl ? (
          <>
            <img 
              src={outfit.imageUrl} 
              alt={`${outfit.category} outfit`} 
              className="w-full h-full object-cover object-center"
            />
            {/* Overlay for Edit Action */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <button
                onClick={() => onEdit(outfit)}
                className="bg-white text-stone-900 px-6 py-2 rounded-full font-medium hover:bg-stone-100 transform hover:scale-105 transition-all shadow-lg flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l2.846-.813a1.125 1.125 0 00.41-.192l6.83-6.83a2.25 2.25 0 013.182 3.182l-6.83 6.83a1.125 1.125 0 00-.192.41l-.813 2.846 10.466 3.822 1.637 1.637Z" />
                </svg>
                调整搭配
              </button>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-sm">
            等待上传...
          </div>
        )}
      </div>
    </div>
  );
};