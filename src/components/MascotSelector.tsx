import React from 'react';
import { Mascot } from '../types';
import { MASCOTS } from '../data/mascots';
import { CheckCircle2, X, Sparkles } from 'lucide-react';

interface MascotSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMascot: Mascot;
  onSelectMascot: (mascot: Mascot) => void;
}

export const MascotSelector: React.FC<MascotSelectorProps> = ({
  isOpen,
  onClose,
  selectedMascot,
  onSelectMascot,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2 text-amber-600 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>초등 4학년 탐험 파트너 선택</span>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-1">
          어떤 캐릭터 파트너와 함께 공부할까?
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          마음에 드는 캐릭터를 선택하면 발표 대본과 인포그래픽에서 친근하게 가이드해줘요!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MASCOTS.map((mascot) => {
            const isSelected = selectedMascot.id === mascot.id;
            return (
              <div
                key={mascot.id}
                onClick={() => {
                  onSelectMascot(mascot);
                  onClose();
                }}
                className={`group relative p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-amber-500 bg-amber-50/60 shadow-md ring-2 ring-amber-400/30'
                    : 'border-slate-200 hover:border-amber-300 hover:bg-slate-50'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 text-amber-600">
                    <CheckCircle2 className="w-5 h-5 fill-amber-500 text-white" />
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <img
                    src={mascot.avatarUrl}
                    alt={mascot.name}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-sm flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">
                      {mascot.name}
                    </h3>
                    <span className="inline-block text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md mb-1">
                      {mascot.role}
                    </span>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {mascot.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 text-xs italic text-slate-500">
                  "{mascot.catchphrase}"
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
