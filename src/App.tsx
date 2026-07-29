import React, { useState, useEffect } from 'react';
import { Mascot, SummaryResponse, ViewTab } from './types';
import { MASCOTS } from './data/mascots';
import { Header } from './components/Header';
import { MascotSelector } from './components/MascotSelector';
import { VideoInputBar } from './components/VideoInputBar';
import { DashboardView } from './components/DashboardView';
import { InfographicView } from './components/InfographicView';
import { PPTView } from './components/PPTView';
import { QuizModal } from './components/QuizModal';
import {
  FileText,
  Presentation,
  Zap,
  HelpCircle,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';

export default function App() {
  const [currentMascot, setCurrentMascot] = useState<Mascot>(MASCOTS[0]);
  const [summaryData, setSummaryData] = useState<SummaryResponse | null>(null);
  const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  const [isMascotModalOpen, setIsMascotModalOpen] = useState<boolean>(false);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);

  // Request summary from server API
  const handleFetchSummary = async (url: string) => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/summarize-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          mascotName: currentMascot.name,
          mascotId: currentMascot.id,
        }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || '영상 요약 중 오류가 발생했습니다.');
      }

      const data: SummaryResponse = await res.json();
      setSummaryData(data);
    } catch (err: any) {
      console.error('Fetch summary error:', err);
      setErrorMsg(err.message || '요약을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  // Auto load default requested video on initial load
  useEffect(() => {
    handleFetchSummary('https://youtu.be/JNVaBKBUrcA?si=RKnrWvfq4bKQcISU');
  }, []);

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans flex flex-col selection:bg-amber-200">
      {/* Header */}
      <Header
        currentMascot={currentMascot}
        onOpenMascotSelector={() => setIsMascotModalOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={() => setAudioEnabled(!audioEnabled)}
        onSelectPreset={handleFetchSummary}
      />

      {/* Hero Video Input Bar */}
      <VideoInputBar
        currentMascot={currentMascot}
        onSubmitUrl={handleFetchSummary}
        isLoading={isLoading}
      />

      {/* Main App Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Error Alert */}
        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-900 p-4 rounded-2xl mb-6 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
            <p className="text-sm font-bold">{errorMsg}</p>
          </div>
        )}

        {/* Loading Spinner Skeleton */}
        {isLoading && (
          <div className="bg-white rounded-3xl p-12 text-center border border-amber-200 shadow-md my-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-amber-600 animate-spin">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">
                {currentMascot.name}가 영상 내용을 분석하고 5대 핵심 키워드를 선발 중이에요!
              </h3>
              <p className="text-sm text-slate-500 mt-1 font-medium">
                대시보드 차트 렌더링, 인포그래픽 포스터, 발표용 PPTX, 4학년 퀴즈를 준비하고 있습니다...
              </p>
            </div>
          </div>
        )}

        {/* Render Generated Results */}
        {!isLoading && summaryData && (
          <div className="space-y-6">
            {/* View Tab Switcher Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-2 overflow-x-auto gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-amber-500 text-white shadow-md scale-102 ring-2 ring-amber-300'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>학습 대시보드 (핵심 키워드 5개)</span>
                </button>

                <button
                  onClick={() => setActiveTab('infographic')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all ${
                    activeTab === 'infographic'
                      ? 'bg-orange-500 text-white shadow-md scale-102 ring-2 ring-orange-300'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>인포그래픽 포스터</span>
                </button>

                <button
                  onClick={() => setActiveTab('ppt')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all ${
                    activeTab === 'ppt'
                      ? 'bg-indigo-600 text-white shadow-md scale-102 ring-2 ring-indigo-300'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <Presentation className="w-4 h-4" />
                  <span>발표용 PPT</span>
                  <span className="bg-indigo-400/30 text-indigo-950 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    다운로드
                  </span>
                </button>
              </div>

              <button
                onClick={() => setIsQuizOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-xs sm:text-sm shadow-md hover:opacity-95 transition-all flex-shrink-0"
              >
                <Zap className="w-4 h-4" />
                <span>4학년 맞춤 퀴즈 ({summaryData.quizzes.length}문항)</span>
              </button>
            </div>

            {/* Active View Container */}
            {activeTab === 'dashboard' && (
              <DashboardView
                data={summaryData}
                mascot={currentMascot}
                audioEnabled={audioEnabled}
                onNavigateTab={(tab) => {
                  if (tab === 'quiz') {
                    setIsQuizOpen(true);
                  } else {
                    setActiveTab(tab);
                  }
                }}
              />
            )}

            {activeTab === 'infographic' && (
              <InfographicView
                data={summaryData}
                mascot={currentMascot}
                audioEnabled={audioEnabled}
                onOpenQuiz={() => setIsQuizOpen(true)}
              />
            )}

            {activeTab === 'ppt' && (
              <PPTView
                data={summaryData}
                mascot={currentMascot}
                audioEnabled={audioEnabled}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900">초등 4학년 지식 탐험대</span>
            <span>•</span>
            <span>YouTube 영상 핵심 키워드 5개 선발 & 대시보드 인포그래픽 서비스</span>
          </div>
          <div>가이드 파트너: {currentMascot.name} ({currentMascot.role})</div>
        </div>
      </footer>

      {/* Modals */}
      <MascotSelector
        isOpen={isMascotModalOpen}
        onClose={() => setIsMascotModalOpen(false)}
        selectedMascot={currentMascot}
        onSelectMascot={(mascot) => {
          setCurrentMascot(mascot);
          if (summaryData && summaryData.videoInfo) {
            handleFetchSummary(summaryData.videoInfo.url);
          }
        }}
      />

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        quizzes={summaryData?.quizzes || []}
        mascot={currentMascot}
      />
    </div>
  );
}

