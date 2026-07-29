import React from 'react';
import { Mascot } from '../types';
import { Sparkles, Volume2, VolumeX, UserCheck, Tv } from 'lucide-react';

interface HeaderProps {
  currentMascot: Mascot;
  onOpenMascotSelector: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onSelectPreset: (url: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMascot,
  onOpenMascotSelector,
  audioEnabled,
  onToggleAudio,
  onSelectPreset,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center text-white font-extrabold shadow-md shadow-orange-500/20">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black tracking-tight text-slate-900 sm:text-xl">
                초4 지식 탐험대
              </h1>
              <span className="bg-orange-100 text-orange-700 font-bold text-xs px-2 py-0.5 rounded-full border border-orange-200">
                인포그래픽 & PPT
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              YouTube 영상을 초등학교 4학년 맞춤 요약으로 순식간에 변환!
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Preset Quick Link button for JNVaBKBUrcA */}
          <button
            onClick={() => onSelectPreset('https://youtu.be/JNVaBKBUrcA?si=RKnrWvfq4bKQcISU')}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold transition-all shadow-2xs"
            title="요청된 추천 영상 바로 시작"
          >
            <Tv className="w-3.5 h-3.5 text-amber-600" />
            <span>★ 추천 영상 (JNVaBKBUrcA)</span>
          </button>

          {/* Audio TTS toggle */}
          <button
            onClick={onToggleAudio}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              audioEnabled
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-2xs'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
            }`}
            title="캐릭터 음성 읽기 ON/OFF"
          >
            {audioEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-600 animate-bounce" />
                <span className="hidden sm:inline">음성 가이드 ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">음성 OFF</span>
              </>
            )}
          </button>

          {/* Mascot Character Switcher Button */}
          <button
            onClick={onOpenMascotSelector}
            className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold shadow-sm transition-all border border-slate-700 active:scale-95"
          >
            <img
              src={currentMascot.avatarUrl}
              alt={currentMascot.name}
              className="w-6 h-6 rounded-full object-cover ring-2 ring-amber-300"
              referrerPolicy="no-referrer"
            />
            <span className="max-w-[100px] truncate">{currentMascot.name}</span>
            <UserCheck className="w-3.5 h-3.5 text-amber-400 ml-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
