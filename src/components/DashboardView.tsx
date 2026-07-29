import React, { useState } from 'react';
import { Mascot, SummaryResponse, TopKeyword } from '../types';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import {
  Sparkles,
  Award,
  Clock,
  BookOpen,
  BarChart3,
  PieChart as PieIcon,
  Zap,
  Volume2,
  CheckCircle,
  HelpCircle,
  Lightbulb,
  Search,
  ArrowRight,
  Target,
  Activity,
  Star,
} from 'lucide-react';
import { speakText } from '../utils/speechUtils';

interface DashboardViewProps {
  data: SummaryResponse;
  mascot: Mascot;
  audioEnabled: boolean;
  onNavigateTab: (tab: 'infographic' | 'ppt' | 'quiz') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  data,
  mascot,
  audioEnabled,
  onNavigateTab,
}) => {
  const [selectedKeyword, setSelectedKeyword] = useState<TopKeyword | null>(
    data.top5Keywords[0] || null
  );

  const { dashboardMetrics, top5Keywords } = data;

  // Prepare BarChart data for Top 5 Keywords Weight
  const keywordChartData = top5Keywords.map((kw) => ({
    name: kw.keyword,
    score: kw.weight,
    category: kw.category,
  }));

  const COLORS = ['#f59e0b', '#ea580c', '#10b981', '#6366f1', '#a855f7'];

  const speakKeyword = (kw: TopKeyword) => {
    if (!audioEnabled) return;
    speakText(
      `${kw.rank}위 핵심 키워드! ${kw.keyword}. ${kw.summary}. 실생활 예시: ${kw.example}`
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 opacity-15 pointer-events-none">
          <BarChart3 className="w-64 h-64 text-white" />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/20 backdrop-blur-md p-1.5 flex-shrink-0 shadow-inner border border-white/30">
              <img
                src={mascot.avatarUrl}
                alt={mascot.name}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black mb-1 border border-white/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span>AI 대시보드 렌더링 시스템</span>
              </div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                선발된 핵심 키워드 5개 & 학습 지표 대시보드
              </h1>
              <p className="text-xs sm:text-sm text-amber-100 mt-1 font-medium max-w-xl">
                {mascot.name}가 분석한 영상의 핵심 키워드 가중치, 주제 비중, 5대 지식 역량 차트를 한눈에 확인해 보세요!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <button
              onClick={() => onNavigateTab('infographic')}
              className="flex-1 sm:flex-initial px-4 py-3 rounded-2xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm shadow-md hover:bg-amber-50 transition-all flex items-center justify-center gap-2 group"
            >
              <span>인포그래픽 포스터</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Top Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-bold">학습 중요도</div>
            <div className="text-xl font-black text-slate-900">
              {dashboardMetrics.importanceScore}
              <span className="text-xs text-amber-600 font-bold ml-0.5">/100</span>
            </div>
            <div className="text-[10px] text-emerald-600 font-bold">초등 4학년 필수</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-bold">권장 난이도</div>
            <div className="text-sm font-black text-slate-900 truncate">
              {dashboardMetrics.difficultyLevel}
            </div>
            <div className="text-[10px] text-indigo-600 font-bold">초등 4학년 최적화</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-bold">권장 학습 시간</div>
            <div className="text-sm font-black text-slate-900 truncate">
              {dashboardMetrics.estimatedStudyTime}
            </div>
            <div className="text-[10px] text-emerald-600 font-bold">숏폼 핵심 요약</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-bold">선발 키워드</div>
            <div className="text-xl font-black text-slate-900">
              5<span className="text-xs font-bold text-slate-500">개 완벽 추출</span>
            </div>
            <div className="text-[10px] text-purple-600 font-bold">가중치 랭킹 순</div>
          </div>
        </div>
      </div>

      {/* CORE SECTION 1: TOP 5 KEYWORDS SPOTLIGHT CARDS */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6 border-b border-slate-100 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-1">
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>영상 핵심 개념 EXTRACTION</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              🏆 선발된 핵심 키워드 TOP 5
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            카드나 재생 버튼을 누르면 {mascot.name}가 설명해 드려요!
          </p>
        </div>

        {/* TOP 5 Keywords Cards Horizontal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-6">
          {top5Keywords.map((kw, idx) => {
            const isSelected = selectedKeyword?.keyword === kw.keyword;
            const rankBadges = ['🥇 1위', '🥈 2위', '🥉 3위', '🏅 4위', '🏅 5위'];
            const rankBg = [
              'border-amber-400 bg-amber-50/50 text-amber-900',
              'border-slate-300 bg-slate-50/50 text-slate-900',
              'border-orange-300 bg-orange-50/50 text-orange-900',
              'border-indigo-300 bg-indigo-50/50 text-indigo-900',
              'border-purple-300 bg-purple-50/50 text-purple-900',
            ][idx % 5];

            return (
              <div
                key={kw.keyword}
                onClick={() => setSelectedKeyword(kw)}
                className={`cursor-pointer rounded-2xl p-4 border-2 transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? `${rankBg} ring-2 ring-amber-400 shadow-lg scale-102`
                    : 'border-slate-200 bg-white hover:border-amber-300 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white font-black text-[11px]">
                      {rankBadges[idx]}
                    </span>
                    <span className="text-xs font-extrabold text-amber-600">
                      {kw.weight}점
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 mb-1 leading-snug">
                    {kw.keyword}
                  </h3>
                  {kw.englishTerm && (
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-2 truncate">
                      {kw.englishTerm}
                    </div>
                  )}

                  <p className="text-xs text-slate-600 line-clamp-2 mb-3 leading-relaxed">
                    {kw.summary}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {kw.category}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakKeyword(kw);
                    }}
                    className="p-1.5 rounded-full bg-amber-100 text-amber-700 hover:bg-amber-200 transition-colors"
                    title="음성 듣기"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Keyword Detailed Spotlight Panel */}
        {selectedKeyword && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-black text-lg flex-shrink-0 shadow-md">
                #{selectedKeyword.rank}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-lg font-black text-slate-900">
                    {selectedKeyword.keyword}
                  </h4>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                    중요도 {selectedKeyword.weight}%
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-medium mb-2">
                  {selectedKeyword.summary}
                </p>
                <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs text-slate-600">
                  <span className="font-bold text-amber-600 mr-1.5">🌱 초4 실생활 예시:</span>
                  {selectedKeyword.example}
                </div>
              </div>
            </div>

            <button
              onClick={() => speakKeyword(selectedKeyword)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-white font-bold text-xs shadow hover:bg-amber-600 transition-colors self-stretch sm:self-auto justify-center"
            >
              <Volume2 className="w-4 h-4" />
              <span>{mascot.name} 음성 설명 듣기</span>
            </button>
          </div>
        )}
      </div>

      {/* CORE SECTION 2: DASHBOARD VISUALIZATION CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Key Keywords Weight Bar Chart (8 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-600">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    5대 핵심 키워드 가중치 분석
                  </h3>
                  <p className="text-xs text-slate-500">
                    영상의 주요 개념별 중요도 가중치 점수 (100점 만점)
                  </p>
                </div>
              </div>
            </div>

            {/* Recharts BarChart */}
            <div className="h-64 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={keywordChartData} margin={{ top: 20, right: 20, left: -20, bottom: 20 }}>
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fontWeight: 700, fill: '#475569' }}
                    interval={0}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg text-xs">
                            <div className="font-bold border-b border-slate-700 pb-1 mb-1">
                              {data.name}
                            </div>
                            <div>
                              가중치 점수: <span className="text-amber-400 font-extrabold">{data.score}점</span>
                            </div>
                            <div className="text-slate-400 text-[10px]">{data.category}</div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                    {keywordChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-3 text-xs text-amber-900 font-medium flex items-center gap-2 mt-2">
            <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>가장 가중치가 높은 1위 키워드가 오늘 학습의 가장 핵심적인 열쇠예요!</span>
          </div>
        </div>

        {/* Chart 2: Topic Distribution Pie Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
                <PieIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">
                  주제 비중 분포
                </h3>
                <p className="text-xs text-slate-500">
                  영상 속 지식의 구성 영역 비율
                </p>
              </div>
            </div>

            {/* Recharts PieChart */}
            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardMetrics.topicDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {dashboardMetrics.topicDistribution.map((entry, index) => (
                      <Cell
                        key={`pie-cell-${index}`}
                        fill={entry.color || COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any, name: any) => [`${value}%`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Topic Distribution Legend list */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {dashboardMetrics.topicDistribution.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color || COLORS[idx % COLORS.length] }}
                  />
                  <span className="font-bold text-slate-800 truncate">{item.name}</span>
                </div>
                <span className="font-black text-slate-900 ml-1">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CORE SECTION 3: 5 COMPETENCY SCORES RADAR & MASCOT REPORT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Chart for 5 Competency Scores (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">
                초등 4학년 5대 지식 역량 레이더
              </h3>
              <p className="text-xs text-slate-500">
                이 영상 학습을 통해 성장하는 지식 능력치
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={dashboardMetrics.competencyScores}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#334155' }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar
                  name="역량 점수"
                  dataKey="score"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.4}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mascot Insight Report Card (6 cols) */}
        <div className="lg:col-span-6 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-6 text-white shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={mascot.avatarUrl}
                alt={mascot.name}
                className="w-14 h-14 rounded-2xl border-2 border-white/50 object-cover bg-white/20"
              />
              <div>
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-white/20 border border-white/30 text-amber-100">
                  {mascot.name}의 학습 가이드 리포트
                </span>
                <h3 className="text-lg font-black text-white mt-0.5">
                  &quot;차트로 보는 오늘의 공부 완주!&quot;
                </h3>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-xs sm:text-sm text-amber-50 leading-relaxed font-medium mb-4">
              ✨ {dashboardMetrics.keyInsightSummary}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-white font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-300" />
                <span>핵심 키워드 5개와 가중치를 파악했어요!</span>
              </div>
              <div className="flex items-center gap-2 text-white font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-300" />
                <span>선발된 키워드로 인포그래픽 포스터를 확인해보세요!</span>
              </div>
              <div className="flex items-center gap-2 text-white font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-300" />
                <span>학교에서 발표할 때 PPTX 슬라이드를 바로 내려받을 수 있어요!</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/20 flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => onNavigateTab('infographic')}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-xs shadow hover:bg-amber-100 transition-colors text-center"
            >
              인포그래픽 보기
            </button>
            <button
              onClick={() => onNavigateTab('ppt')}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs shadow hover:bg-slate-800 transition-colors text-center"
            >
              발표용 PPT 다운
            </button>
            <button
              onClick={() => onNavigateTab('quiz')}
              className="px-4 py-2.5 rounded-xl bg-amber-200 text-amber-950 font-extrabold text-xs shadow hover:bg-amber-300 transition-colors text-center"
            >
              퀴즈 풀기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
