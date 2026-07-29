import React, { useState } from 'react';
import { Mascot } from '../types';
import { PRESET_VIDEOS } from '../data/presets';
import { Youtube, Sparkles, ArrowRight, Clipboard, Play } from 'lucide-react';

interface VideoInputBarProps {
  currentMascot: Mascot;
  onSubmitUrl: (url: string) => void;
  isLoading: boolean;
}

export const VideoInputBar: React.FC<VideoInputBarProps> = ({
  currentMascot,
  onSubmitUrl,
  isLoading,
}) => {
  const [inputUrl, setInputUrl] = useState('https://youtu.be/JNVaBKBUrcA?si=RKnrWvfq4bKQcISU');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      onSubmitUrl(inputUrl.trim());
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputUrl(text);
      }
    } catch (err) {
      console.log('Clipboard paste not allowed:', err);
    }
  };

  return (
    <div className="bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Mascot Greeting Banner */}
        <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-amber-200 shadow-sm mb-4 animate-bounce">
          <img
            src={currentMascot.avatarUrl}
            alt={currentMascot.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-amber-400"
            referrerPolicy="no-referrer"
          />
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            {currentMascot.greeting}
          </span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
          YouTube 영상을 넣으면 <span className="text-orange-600 underline decoration-amber-400 decoration-wavy">인포그래픽과 PPT</span>가 뚝딱!
        </h2>
        <p className="text-xs sm:text-base text-slate-600 mb-6 max-w-2xl mx-auto font-medium">
          초등학교 4학년 눈높이에 맞춘 요약 카드, 재미있는 퀴즈, 그리고 발표용 PPTX 파일까지 클릭 한 번으로 만들어드려요.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-6">
          <div className="relative flex items-center bg-white rounded-3xl p-2 shadow-xl border-2 border-orange-300 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-100 transition-all">
            <div className="pl-3 pr-2 text-rose-500">
              <Youtube className="w-6 h-6" />
            </div>

            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="예: https://youtu.be/JNVaBKBUrcA"
              className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-900 placeholder-slate-400 focus:outline-none px-2 py-1"
              disabled={isLoading}
            />

            <button
              type="button"
              onClick={handlePaste}
              className="hidden sm:flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl mr-2 transition-colors"
              title="붙여넣기"
            >
              <Clipboard className="w-3.5 h-3.5" />
              <span>붙여넣기</span>
            </button>

            <button
              type="submit"
              disabled={isLoading || !inputUrl.trim()}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-sm sm:text-base px-5 py-3 rounded-2xl shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap active:scale-95"
            >
              {isLoading ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  <span>요약하는 중...</span>
                </>
              ) : (
                <>
                  <span>생성하기</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Preset Video Chips */}
        <div className="flex items-center justify-center flex-wrap gap-2 text-xs">
          <span className="font-bold text-slate-500 py-1">추천 탐험 목록:</span>
          {PRESET_VIDEOS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => {
                setInputUrl(preset.url);
                onSubmitUrl(preset.url);
              }}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-800 border border-slate-200 hover:border-orange-300 font-medium transition-all shadow-2xs"
            >
              <Play className="w-3 h-3 text-orange-500 fill-orange-500 group-hover:scale-110 transition-transform" />
              <span className="font-bold">{preset.title}</span>
              <span className="bg-orange-100 text-orange-700 text-[10px] px-1.5 py-0.2 rounded-md font-bold">
                {preset.badge}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
