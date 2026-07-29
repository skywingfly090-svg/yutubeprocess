import React, { useRef, useState } from 'react';
import { SummaryResponse, Mascot } from '../types';
import { toPng } from 'html-to-image';
import {
  Sparkles,
  Download,
  Volume2,
  VolumeX,
  BookOpen,
  CheckCircle2,
  Zap,
  HelpCircle,
  Award,
  Globe,
  Share2,
  ExternalLink,
} from 'lucide-react';

interface InfographicViewProps {
  data: SummaryResponse;
  mascot: Mascot;
  audioEnabled: boolean;
  onOpenQuiz: () => void;
}

export const InfographicView: React.FC<InfographicViewProps> = ({
  data,
  mascot,
  audioEnabled,
  onOpenQuiz,
}) => {
  const posterRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);

  const { videoInfo, infographic } = data;

  // Speak text using Web Speech API
  const handleSpeak = (text: string, index: number) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingIndex === index) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.95; // Slightly clear and deliberate for 4th graders
    utterance.pitch = 1.1;

    utterance.onend = () => setSpeakingIndex(null);
    utterance.onerror = () => setSpeakingIndex(null);

    setSpeakingIndex(index);
    window.speechSynthesis.speak(utterance);
  };

  // Download Infographic Poster as PNG
  const handleDownloadPNG = async () => {
    if (!posterRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(posterRef.current, { cacheBust: true, quality: 0.95 });
      const link = document.createElement('a');
      link.download = `초4_인포그래픽_${videoInfo.videoId || 'summary'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs sm:text-sm font-extrabold text-slate-800">
            초등 4학년 맞춤 인포그래픽 포스터
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenQuiz}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-xs shadow-xs hover:opacity-95 transition-all"
          >
            <Zap className="w-4 h-4" />
            <span>4학년 맞춤 퀴즈 풀어보기</span>
          </button>

          <button
            onClick={handleDownloadPNG}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all shadow-xs disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>{isExporting ? '이미지 만드는 중...' : '포스터 저장 (PNG)'}</span>
          </button>
        </div>
      </div>

      {/* Main Infographic Poster Content */}
      <div
        ref={posterRef}
        className="bg-slate-50 p-6 sm:p-8 rounded-3xl border-2 border-amber-200/80 shadow-xl space-y-8"
      >
        {/* Header Section */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-6 sm:p-8 rounded-2xl text-white relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-amber-200">
                <Sparkles className="w-3.5 h-3.5" />
                <span>초등 4학년 맞춤 가이드: {mascot.name}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black leading-tight text-white">
                {infographic.mainHeadline}
              </h2>
              <p className="text-amber-100 text-sm sm:text-base font-medium">
                {infographic.subHeadline}
              </p>
            </div>

            {/* Video Thumbnail Card */}
            <div className="flex-shrink-0 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 w-full md:w-64">
              <img
                src={videoInfo.thumbnailUrl}
                alt={videoInfo.title}
                className="w-full h-36 object-cover rounded-xl shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="mt-2 px-1">
                <p className="text-xs font-bold text-white line-clamp-1">{videoInfo.title}</p>
                <p className="text-[11px] text-amber-200 flex items-center justify-between mt-0.5">
                  <span>{videoInfo.authorName}</span>
                  <a
                    href={videoInfo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline flex items-center gap-0.5"
                  >
                    <span>원본보기</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Mascot Speech Tip */}
          <div className="mt-6 pt-4 border-t border-white/20 flex items-center gap-3">
            <img
              src={mascot.avatarUrl}
              alt={mascot.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-md flex-shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold text-white flex items-center justify-between">
              <span>💬 {mascot.name}: "{infographic.mascotTip}"</span>
              <button
                onClick={() => handleSpeak(infographic.mascotTip, 999)}
                className="p-1 rounded-lg bg-white/20 hover:bg-white/30 text-white ml-2 transition-colors"
                title="음성 듣기"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Big Stat Badges (3 cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {infographic.statBadges.map((badge, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow text-center relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-1.5 ${badge.color}`} />
              <div className="text-3xl font-black text-slate-900 mb-1">{badge.value}</div>
              <div className="text-xs font-extrabold text-amber-600 uppercase tracking-wider mb-0.5">
                {badge.label}
              </div>
              <div className="text-xs text-slate-500 font-medium">{badge.subtext}</div>
            </div>
          ))}
        </div>

        {/* TOP 5 EXTRACTED KEYWORDS SPOTLIGHT BAR */}
        {data.top5Keywords && data.top5Keywords.length > 0 && (
          <div className="bg-amber-500/10 border-2 border-amber-300 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                <h3 className="text-lg font-black text-slate-900">
                  영상 핵심 키워드 TOP 5
                </h3>
              </div>
              <span className="text-xs font-extrabold bg-amber-500 text-white px-2.5 py-0.5 rounded-full">
                AI 선발 완료
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {data.top5Keywords.map((kw, idx) => (
                <div
                  key={kw.keyword || idx}
                  className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-slate-900 text-white">
                        #{kw.rank}
                      </span>
                      <span className="text-[11px] font-black text-amber-600">
                        {kw.weight}점
                      </span>
                    </div>
                    <div className="font-black text-sm text-slate-900 mb-1 truncate">
                      {kw.keyword}
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                      {kw.summary}
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] font-bold text-amber-700 bg-amber-50 p-1.5 rounded">
                    예: {kw.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Points Grid (4 Cards) */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-orange-600" />
            <h3 className="text-xl font-black text-slate-900">
              초4 탐험대가 꼭 알아야 할 4가지 핵심 지식
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {infographic.keyPoints.map((kp, idx) => (
              <div
                key={kp.id || idx}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-orange-300 transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="bg-orange-100 text-orange-800 text-xs font-extrabold px-2.5 py-1 rounded-full border border-orange-200">
                      {kp.badgeText || `핵심 ${idx + 1}`}
                    </span>
                    <button
                      onClick={() => handleSpeak(`${kp.title}. ${kp.details}`, idx)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                      title="이 내용 음성으로 듣기"
                    >
                      {speakingIndex === idx ? (
                        <VolumeX className="w-4 h-4 text-orange-600 animate-pulse" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <h4 className="text-lg font-extrabold text-slate-900 mb-1">
                    {kp.title}
                  </h4>
                  <p className="text-sm font-bold text-amber-700 mb-2">
                    {kp.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {kp.details}
                  </p>
                </div>

                {/* Did You Know Fun Fact */}
                {kp.funFact && (
                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900 font-medium flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-amber-800">알고 있었나요?</span>{' '}
                      {kp.funFact}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-Step Flowchart */}
        {infographic.flowChart && infographic.flowChart.length > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-black text-slate-900">
                한눈에 따라오는 4단계 과정 흐름
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 relative">
              {infographic.flowChart.map((flow, idx) => (
                <div
                  key={idx}
                  className="bg-indigo-50/60 p-4 rounded-xl border border-indigo-100 text-center relative"
                >
                  <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                    {flow.stepNumber || idx + 1}
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm mb-1">
                    {flow.title}
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">{flow.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Kid-Friendly Glossary Section */}
        {infographic.glossary && infographic.glossary.length > 0 && (
          <div className="bg-emerald-50/80 p-6 rounded-2xl border border-emerald-200">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="w-5 h-5 text-emerald-700" />
              <h3 className="text-lg font-black text-emerald-900">
                초4 어휘력 쑥쑥! 쉬운 단어장
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {infographic.glossary.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-emerald-200/80 shadow-2xs space-y-1"
                >
                  <h4 className="font-extrabold text-emerald-950 text-sm">
                    {item.term}
                  </h4>
                  <p className="text-xs text-slate-700 font-bold">
                    {item.simpleDefinition}
                  </p>
                  <p className="text-[11px] text-slate-500 italic">
                    예시: "{item.example}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Takeaway Footer */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-slate-900 font-black text-xl shadow-md">
              🏅
            </div>
            <div>
              <h4 className="font-black text-base text-amber-300">
                오늘의 탐험 완주 메시지
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                {infographic.takeawayMessage}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenQuiz}
            className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-colors shadow-md"
          >
            퀴즈로 실력 확인하기 →
          </button>
        </div>
      </div>
    </div>
  );
};
