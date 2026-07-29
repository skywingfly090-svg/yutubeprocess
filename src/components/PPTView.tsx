import React, { useState } from 'react';
import { SummaryResponse, Mascot, PPTSlide } from '../types';
import { exportToPPTX } from '../utils/pptxExport';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Sparkles,
  MessageSquare,
  FileText,
  Presentation,
  CheckCircle2,
} from 'lucide-react';

interface PPTViewProps {
  data: SummaryResponse;
  mascot: Mascot;
  audioEnabled: boolean;
}

export const PPTView: React.FC<PPTViewProps> = ({ data, mascot, audioEnabled }) => {
  const { ppt, videoInfo } = data;
  const slides = ppt.slides || [];
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentSlide: PPTSlide = slides[currentSlideIndex] || slides[0];

  const handleNext = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  const handleDownloadPPTX = () => {
    exportToPPTX(ppt, mascot, videoInfo);
  };

  const handleSpeakSlide = () => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = `${currentSlide.title}. ${currentSlide.speakerNotes}. ${currentSlide.mascotDialogue}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Color theme mapper for slides
  const getThemeStyle = (theme: string) => {
    switch (theme) {
      case 'indigo':
        return {
          bg: 'bg-indigo-900 text-white',
          card: 'bg-indigo-800/80 border-indigo-700 text-indigo-50',
          accent: 'text-amber-300',
          badge: 'bg-amber-400 text-slate-900',
        };
      case 'sky':
        return {
          bg: 'bg-sky-900 text-white',
          card: 'bg-sky-800/80 border-sky-700 text-sky-50',
          accent: 'text-amber-300',
          badge: 'bg-sky-400 text-slate-950',
        };
      case 'amber':
        return {
          bg: 'bg-amber-950 text-white',
          card: 'bg-amber-900/80 border-amber-800 text-amber-50',
          accent: 'text-amber-300',
          badge: 'bg-amber-400 text-amber-950',
        };
      case 'emerald':
        return {
          bg: 'bg-emerald-950 text-white',
          card: 'bg-emerald-900/80 border-emerald-800 text-emerald-50',
          accent: 'text-emerald-300',
          badge: 'bg-emerald-400 text-emerald-950',
        };
      case 'rose':
        return {
          bg: 'bg-rose-950 text-white',
          card: 'bg-rose-900/80 border-rose-800 text-rose-50',
          accent: 'text-rose-300',
          badge: 'bg-rose-400 text-rose-950',
        };
      default:
        return {
          bg: 'bg-slate-900 text-white',
          card: 'bg-slate-800/80 border-slate-700 text-slate-50',
          accent: 'text-amber-300',
          badge: 'bg-amber-400 text-slate-900',
        };
    }
  };

  const themeStyle = getThemeStyle(currentSlide.bgTheme);

  return (
    <div className="space-y-6">
      {/* PPT Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center gap-2">
          <Presentation className="w-5 h-5 text-indigo-600" />
          <h3 className="text-sm font-extrabold text-slate-900">
            초4 발표용 PPT (총 {slides.length}장)
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              showSpeakerNotes
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>발표 대본 {showSpeakerNotes ? '숨기기' : '보기'}</span>
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? '축소' : '전체화면 발표'}</span>
          </button>

          <button
            onClick={handleDownloadPPTX}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md transition-all active:scale-95"
          >
            <Download className="w-4 h-4 text-amber-300" />
            <span>PPTX 다운로드</span>
          </button>
        </div>
      </div>

      {/* Main Slide Stage Container */}
      <div
        className={`relative transition-all ${
          isFullscreen
            ? 'fixed inset-0 z-50 bg-slate-950 p-6 sm:p-12 flex flex-col justify-between'
            : 'bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-xl'
        }`}
      >
        {/* Slide Screen Canvas */}
        <div
          className={`w-full aspect-16/9 rounded-2xl p-6 sm:p-10 ${themeStyle.bg} flex flex-col justify-between relative overflow-hidden shadow-2xl transition-all border border-white/10`}
        >
          {/* Top Bar inside Slide */}
          <div className="flex items-center justify-between gap-4 z-10">
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-md text-xs font-black ${themeStyle.badge}`}>
                슬라이드 {currentSlide.slideNumber} / {slides.length}
              </span>
              <span className="text-xs text-white/70 font-semibold hidden sm:inline">
                {ppt.presentationTitle}
              </span>
            </div>

            <button
              onClick={handleSpeakSlide}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="슬라이드 음성 읽기"
            >
              {isSpeaking ? (
                <VolumeX className="w-5 h-5 text-amber-400 animate-pulse" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Slide Center Content */}
          <div className="my-auto z-10 space-y-4 max-w-4xl">
            {currentSlide.slideType === 'cover' ? (
              <div className="space-y-4 text-center py-6">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-amber-300 border border-white/10">
                  <Sparkles className="w-4 h-4" />
                  <span>{currentSlide.subtitle || '초등학교 4학년 지식 발표'}</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                  {currentSlide.title}
                </h2>
                <div className="pt-4 flex flex-wrap justify-center gap-2 text-xs font-bold text-slate-200">
                  {currentSlide.bulletPoints.map((bp, idx) => (
                    <span
                      key={idx}
                      className="bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10"
                    >
                      {bp}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* Left 2 cols: Bullets */}
                <div className="md:col-span-2 space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {currentSlide.title}
                  </h3>
                  {currentSlide.subtitle && (
                    <p className={`text-xs sm:text-sm font-bold ${themeStyle.accent}`}>
                      {currentSlide.subtitle}
                    </p>
                  )}

                  <div className="space-y-2 pt-2">
                    {currentSlide.bulletPoints.map((bp, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 bg-black/20 p-3 rounded-xl border border-white/10"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium leading-relaxed">
                          {bp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right col: Mascot Character Dialogue Box */}
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 space-y-3 text-center">
                  <img
                    src={mascot.avatarUrl}
                    alt={mascot.name}
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-300 shadow-md mx-auto"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-xs font-extrabold text-amber-300">
                      {mascot.name} 가이드
                    </span>
                    <p className="text-xs text-white/90 font-bold mt-1 italic">
                      "{currentSlide.mascotDialogue}"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Slide Footer */}
          <div className="flex items-center justify-between text-[11px] text-white/50 z-10 pt-2 border-t border-white/10">
            <span>초등 4학년 지식 탐험대 | 가이드: {mascot.name}</span>
            <span>발표자: 4학년 탐험대원</span>
          </div>
        </div>

        {/* Slide Controls Navigation */}
        <div className="flex items-center justify-between gap-4 mt-4">
          <button
            onClick={handlePrev}
            disabled={currentSlideIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>이전 슬라이드</span>
          </button>

          {/* Thumbnail Indicator Dots / Numbers */}
          <div className="flex items-center gap-1 overflow-x-auto py-1">
            {slides.map((s, idx) => (
              <button
                key={s.id || idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`w-8 h-8 rounded-xl font-black text-xs transition-all ${
                  currentSlideIndex === idx
                    ? 'bg-indigo-600 text-white shadow-md scale-105 ring-2 ring-indigo-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentSlideIndex === slides.length - 1}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <span>다음 슬라이드</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Speaker Notes Drawer (Optional toggle) */}
        {showSpeakerNotes && (
          <div className="mt-4 bg-amber-50 p-4 sm:p-5 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-black text-xs sm:text-sm">
              <MessageSquare className="w-4 h-4 text-amber-600" />
              <span>4학년 학생 발표 대본 (발표할 때 이렇게 말해보세요!):</span>
            </div>
            <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed bg-white/80 p-3 rounded-xl border border-amber-200/60">
              "{currentSlide.speakerNotes}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
