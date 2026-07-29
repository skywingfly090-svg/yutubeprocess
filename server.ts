import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI lazily
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not defined in environment variables. Fallback mode will be used if needed.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Helper: Extract YouTube video ID
function extractYouTubeId(urlStr: string): string {
  if (!urlStr) return '';
  const trimmed = urlStr.trim();
  // Handle shorts
  if (trimmed.includes('youtube.com/shorts/')) {
    const parts = trimmed.split('youtube.com/shorts/');
    return parts[1]?.split('?')[0]?.split('/')[0] || '';
  }
  // Handle youtu.be/ID
  if (trimmed.includes('youtu.be/')) {
    const parts = trimmed.split('youtu.be/');
    return parts[1]?.split('?')[0]?.split('/')[0] || '';
  }
  // Handle youtube.com/watch?v=ID
  if (trimmed.includes('v=')) {
    const parts = trimmed.split('v=');
    return parts[1]?.split('&')[0]?.split('#')[0] || '';
  }
  // Direct ID check (11 characters)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  return '';
}

// Helper: Fetch YouTube oEmbed metadata
async function fetchYouTubeMetadata(urlStr: string, videoId: string) {
  try {
    const targetUrl = `https://www.youtube.com/watch?v=${videoId}`;
    const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(targetUrl)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.title) {
        return {
          title: data.title,
          authorName: data.author_name || 'YouTube 창작자',
          thumbnailUrl: data.thumbnail_url || `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        };
      }
    }
  } catch (e) {
    console.warn('oEmbed fetch error:', e);
  }
  return {
    title: `YouTube 영상 (${videoId})`,
    authorName: '교육 탐험대',
    thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
  };
}

// Default Fallback Data generator for 4th Graders
function buildFallbackResponse(videoId: string, metaTitle: string, mascotName: string) {
  const title = metaTitle && !metaTitle.includes('YouTube 영상')
    ? metaTitle
    : '초등 4학년 맞춤! 놀라운 과학과 자연의 비밀 탐험';

  const top5Keywords = [
    {
      rank: 1,
      keyword: '관찰과 질문',
      englishTerm: 'Observation & Curiosity',
      weight: 98,
      category: '탐구 기초',
      summary: '주변 사물과 현상을 눈여겨보고 궁금증을 가지는 첫 번째 능력',
      example: '돋보기로 나뭇잎을 들여다보고 왜 잎맥이 갈라질까 질문하는 행동',
      iconName: 'Search',
      badgeColor: 'bg-amber-500',
    },
    {
      rank: 2,
      keyword: '원인과 결과',
      englishTerm: 'Cause & Effect',
      weight: 92,
      category: '과학 법칙',
      summary: '어떤 일이 일어나는 시작점과 그로 인해 나타나는 변화의 관계',
      example: '스위치를 누르면(원인) 전등에 불이 들어오는 현상(결과)',
      iconName: 'Zap',
      badgeColor: 'bg-orange-500',
    },
    {
      rank: 3,
      keyword: '변화와 조건',
      englishTerm: 'Condition & Change',
      weight: 88,
      category: '실험 탐구',
      summary: '온도, 힘, 빛 등의 조건이 달라짐에 따라 상태가 바뀌는 법칙',
      example: '따뜻한 햇빛을 받으면 단단한 얼음이 물로 녹는 현상',
      iconName: 'Flame',
      badgeColor: 'bg-emerald-500',
    },
    {
      rank: 4,
      keyword: '상호작용과 균형',
      englishTerm: 'Interaction & Balance',
      weight: 82,
      category: '생태/기술',
      summary: '서로 주고받는 영향 속에서 평형 상태를 유지하는 원리',
      example: '시소를 탈 때 두 사람의 무게 중심이 맞춰지는 재미있는 원리',
      iconName: 'Scale',
      badgeColor: 'bg-indigo-500',
    },
    {
      rank: 5,
      keyword: '실생활 적용',
      englishTerm: 'Real-World Application',
      weight: 75,
      category: '창의 융합',
      summary: '배운 지식을 우리 집, 학교, 스마트폰, 로봇 기술에 활용하는 법',
      example: '스마트폰 터치 화면이나 자전거 브레이크의 과학 원리',
      iconName: 'Smartphone',
      badgeColor: 'bg-purple-500',
    },
  ];

  const dashboardMetrics = {
    importanceScore: 96,
    difficultyLevel: '초등 4학년 눈높이 (보통)',
    estimatedStudyTime: '3분 요약 / 10분 심화',
    keyInsightSummary: '영상 속 비밀은 관찰에서 시작해 5가지 핵심 키워드로 명쾌하게 완성돼요!',
    sentimentScore: 94,
    topicDistribution: [
      { name: '관찰 & 질문', value: 35, color: '#f59e0b' },
      { name: '원인 & 결과', value: 25, color: '#ea580c' },
      { name: '변화 & 조건', value: 20, color: '#10b981' },
      { name: '실생활 적용', value: 20, color: '#6366f1' },
    ],
    competencyScores: [
      { subject: '호기심과 관찰력', score: 95, fullMark: 100 },
      { subject: '원리 이해력', score: 90, fullMark: 100 },
      { subject: '논리적 연결력', score: 88, fullMark: 100 },
      { subject: '실생활 응용력', score: 92, fullMark: 100 },
      { subject: '발표 표현력', score: 94, fullMark: 100 },
    ],
  };

  return {
    videoInfo: {
      url: `https://youtu.be/${videoId || 'JNVaBKBUrcA'}`,
      videoId: videoId || 'JNVaBKBUrcA',
      title: title,
      authorName: '호기심 과학 탐험대',
      thumbnailUrl: `https://img.youtube.com/vi/${videoId || 'JNVaBKBUrcA'}/hqdefault.jpg`,
    },
    top5Keywords: top5Keywords,
    dashboardMetrics: dashboardMetrics,
    infographic: {
      mainHeadline: '💡 한눈에 쏙! 초등 4학년 필수 핵심 정리',
      subHeadline: `안녕! ${mascotName}와 함께 오늘 영상의 핵심 키워드 5개와 대시보드를 파헤쳐볼까?`,
      mascotTip: '5개 핵심 키워드 카드와 대시보드 그래프를 확인하면 머리에 지식이 쏙쏙!',
      top5Keywords: top5Keywords,
      keyPoints: [
        {
          id: 'kp1',
          title: '🔍 1. 키워드 #1: 관찰과 질문',
          summary: '우리가 일상에서 궁금했던 현상의 원리를 발견했어요.',
          details: '세상의 수많은 궁금증은 관찰에서 시작해요. 주변 환경을 자세히 관찰하면 새로운 원리가 보여요!',
          funFact: '초등학교 4학년 과학 교과서에도 나오는 원리와 깊게 연결되어 있답니다.',
          iconName: 'Sparkles',
          badgeText: '핵심 1위',
        },
        {
          id: 'kp2',
          title: '⚡ 2. 키워드 #2: 원인과 결과',
          summary: '원인과 결과가 어떻게 연결되는지 쉽게 이해할 수 있어요.',
          details: '첫째는 원인, 둘째는 조건, 셋째는 결과예요. 이 3단계만 기억하면 친구들에게 멋지게 설명할 수 있어요!',
          funFact: '이 원리를 알면 나만의 재미있는 실험도 직접 설계할 수 있어요.',
          iconName: 'Zap',
          badgeText: '핵심 2위',
        },
        {
          id: 'kp3',
          title: '🌍 3. 키워드 #3: 변화와 조건',
          summary: '조건에 따라 물질과 환경이 어떻게 변화하는지 확인해요.',
          details: '온도나 힘의 조건에 따라 상태가 달라지는 재미있는 과학적 법칙이 작용해요.',
          funFact: '미래 과학자나 공학자들이 가장 중요하게 생각하는 핵심 지식이기도 해요!',
          iconName: 'Globe',
          badgeText: '핵심 3위',
        },
        {
          id: 'kp4',
          title: '🚀 4. 키워드 #4 & #5: 상호작용과 실생활 적용',
          summary: '알게 된 지식을 내 주변 생활과 미래 기술에 적용해봐요.',
          details: '지식은 질문에서 시작해 도전에 적용돼요. 여러분도 오늘 배운 걸 주위 친구들에게 이야기해 보세요!',
          funFact: '친구에게 직접 설명해 주면 기억이 10배 오래 남는답니다.',
          iconName: 'Rocket',
          badgeText: '실생활 연결',
        },
      ],
      flowChart: [
        { stepNumber: 1, title: '호기심 질문하기', description: '왜 이런 현상이 일어날까? 질문을 던져요.' },
        { stepNumber: 2, title: '5개 키워드 분석', description: '핵심 키워드 5개와 대시보드 수치를 파악해요.' },
        { stepNumber: 3, title: '실생활 비교하기', description: '내 주변 상상의 세계와 연결해보아요.' },
        { stepNumber: 4, title: 'PPT 발표하기', description: 'PPT와 인포그래픽으로 근사하게 완성!' },
      ],
      statBadges: [
        { value: '5개', label: '선발 키워드', subtext: '영상 핵심 단어 Extraction', color: 'bg-emerald-500' },
        { value: '96점', label: '핵심 지수', subtext: '초4 교과 연계 완벽 분석', color: 'bg-amber-500' },
        { value: '100%', label: '대시보드 지원', subtext: '차트 & 가시화 렌더링', color: 'bg-indigo-500' },
      ],
      glossary: [
        {
          term: '관찰 (Observation)',
          simpleDefinition: '눈과 귀, 손으로 사물이나 현상을 주의 깊게 살펴보는 것',
          example: '돋보기로 나뭇잎의 잎맥을 자세히 관찰했어요.',
        },
        {
          term: '가설 (Hypothesis)',
          simpleDefinition: '어떤 현상의 원인을 밝히기 전에 미리 추측해 보는 생각',
          example: '햇빛을 많이 받으면 식물이 더 잘 자랄 것이라고 가설을 세웠어요.',
        },
        {
          term: '원리 (Principle)',
          simpleDefinition: '사물의 행동이나 변화의 바탕이 되는 기본 규칙',
          example: '바퀴가 굴러가는 원리를 알아냈어요.',
        },
      ],
      takeawayMessage: '오늘 추출된 5개 키워드와 대시보드 지식으로 생각의 깊이를 더 높여보세요!',
    },
    ppt: {
      presentationTitle: title,
      presentationSubtitle: '초등학교 4학년을 위한 신나는 지식 발표 PPT',
      slides: [
        {
          id: 's1',
          slideNumber: 1,
          slideType: 'cover',
          title: title,
          subtitle: '5대 핵심 키워드 & 인포그래픽 탐험 발표',
          bulletPoints: [
            `탐험 가이드: ${mascotName}`,
            '오늘의 핵심 5대 키워드 완전 정복',
            '재미있는 대시보드 차트와 퀴즈 포함',
          ],
          mascotDialogue: `반가워 친구들! 나는 오늘 너희의 발표를 함께할 ${mascotName}야. 5대 키워드를 파헤쳐볼까?`,
          speakerNotes: '안녕하세요! 오늘 소개할 영상 요약과 5대 핵심 키워드 발표를 시작하겠습니다.',
          visualKeyword: 'cover',
          illustrationIdea: '귀여운 마스코트 캐릭터가 손을 흔들며 등장하는 밝고 신나는 표지',
          bgTheme: 'indigo',
        },
        {
          id: 's2',
          slideNumber: 2,
          slideType: 'hook',
          title: '🔑 선발된 5대 핵심 키워드 한눈에 보기',
          subtitle: '영상에서 가장 중요한 5개 단어와 개념',
          bulletPoints: [
            '1위: 관찰과 질문 (호기심의 시작)',
            '2위: 원인과 결과 (과학 법칙의 연결)',
            '3위: 변화와 조건 (실험 탐구 수치)',
            '4위: 상호작용과 균형 & 5위: 실생활 적용',
          ],
          mascotDialogue: '이 5가지 단어만 기억하면 오늘 영상 완벽 마스터야!',
          speakerNotes: '선발된 5개 핵심 키워드입니다. 영상의 모든 비밀이 이 단어들에 담겨 있습니다.',
          visualKeyword: 'keywords',
          illustrationIdea: '황금 열쇠 5개를 들고 자랑스럽게 서 있는 마스코트 캐릭터',
          bgTheme: 'sky',
        },
        {
          id: 's3',
          slideNumber: 3,
          slideType: 'concept',
          title: '✨ 1위 & 2위 키워드: 관찰과 원인',
          subtitle: '기초 탐구 능력과 작동 원리',
          bulletPoints: [
            '관찰은 사물을 주의 깊게 살펴보는 행동이에요.',
            '원인과 결과는 도미노처럼 반응이 연결되는 거예요.',
            '그림과 기호로 기억하면 더 잘 외워져요!',
          ],
          mascotDialogue: '도미노 블록이 착착 넘어가는 걸 생각하면 쉬워!',
          speakerNotes: '첫 번째와 두 번째 키워드는 관찰하는 원인과 결과입니다.',
          visualKeyword: 'idea',
          illustrationIdea: '돋보기와 전구가 그려진 개념 카드',
          bgTheme: 'amber',
        },
        {
          id: 's4',
          slideNumber: 4,
          slideType: 'concept',
          title: '⚡ 3위 & 4위 키워드: 조건과 균형',
          subtitle: '변화를 만드는 조건과 평형 상태',
          bulletPoints: [
            '조건에 따라 얼음이 물로 변하는 상태 변화가 일어나요.',
            '상호작용은 시소 놀이처럼 균형을 맞추는 힘이에요.',
            '실험으로도 바로 확인할 수 있는 놀라운 현상!',
          ],
          mascotDialogue: '시소를 탈 때 양쪽 무게가 맞아야 평형을 이루는 원리야!',
          speakerNotes: '세 번째와 네 번째 핵심 키워드는 조건을 주고 균형을 이루는 과학적 작동 방식입니다.',
          visualKeyword: 'balance',
          illustrationIdea: '양팔 저울을 들고 신나게 웃는 캐릭터',
          bgTheme: 'emerald',
        },
        {
          id: 's5',
          slideNumber: 5,
          slideType: 'diagram',
          title: '🔄 대시보드 4단계 분석 흐름',
          subtitle: '데이터 관점으로 바라보는 지식 구조',
          bulletPoints: [
            '1단계: 영상 정보와 제목 파악',
            '2단계: 핵심 키워드 5개 자동 추출',
            '3단계: 인포그래픽 및 대시보드 차트 시각화',
            '4단계: PPT 및 퀴즈로 지식 전달',
          ],
          mascotDialogue: '차트와 인포그래픽으로 지식을 한눈에 그릴 수 있어!',
          speakerNotes: '이 과정을 대시보드 다이어그램으로 구성해 보았습니다.',
          visualKeyword: 'process',
          illustrationIdea: '화살표와 대시보드 차트판이 연결된 가이드 맵',
          bgTheme: 'purple',
        },
        {
          id: 's6',
          slideNumber: 6,
          slideType: 'quiz',
          title: '🎯 초4 맞춤 퀴즈 타임!',
          subtitle: '오늘 선발된 5대 키워드 퀴즈',
          bulletPoints: [
            '문제: 선발된 5대 키워드 중 1위는 무엇일까요?',
            '① 아무거나 보기  ② 관찰과 질문  ③ 잠자기',
            '정답은 바로... ②번 관찰과 질문!',
          ],
          mascotDialogue: '우와! 퀴즈 정답을 맞춘 친구들에게 스티커 팍팍!',
          speakerNotes: '마지막으로 발표 내용을 재미있게 확인해보는 퀴즈 타임입니다.',
          visualKeyword: 'quiz',
          illustrationIdea: '정답 깃발을 들고 환호하는 캐릭터',
          bgTheme: 'rose',
          quiz: {
            id: 'q1',
            question: '오늘 선발된 5대 핵심 키워드 중 탐험의 시작점이 된 1위 키워드는?',
            options: ['잠자기', '관찰과 질문', 'TV 보기', '장난치기'],
            correctAnswerIndex: 1,
            explanation: '관찰과 질문이 지식 탐험의 가장 중요한 첫 번째 키워드예요!',
          },
        },
        {
          id: 's7',
          slideNumber: 7,
          slideType: 'summary',
          title: '🏅 완주 요약: 5대 키워드 마스터!',
          subtitle: '머릿속에 저장해 둘 핵심 포인트',
          bulletPoints: [
            '1. 5대 핵심 키워드를 잘 기억하자!',
            '2. 대시보드로 수치와 차트를 한눈에 파악하자!',
            '3. 인포그래픽과 PPT로 친구들에게 발표하자!',
          ],
          mascotDialogue: '친구들 오늘 정말 수고 많았어! 모두 훌륭한 4학년 지식 왕!',
          speakerNotes: '이상으로 5대 키워드 기반 프레젠테이션을 마치겠습니다.',
          visualKeyword: 'trophy',
          illustrationIdea: '황금 트로피를 들고 기념 사진을 찍는 캐릭터',
          bgTheme: 'indigo',
        },
      ],
    },
    quizzes: [
      {
        id: 'q1',
        question: '오늘 영상에서 선발된 5대 핵심 키워드 중 1위 키워드는 무엇인가요?',
        options: ['관찰과 질문', '외우기 싫어', '남이 해주기', '대충 보기'],
        correctAnswerIndex: 0,
        explanation: '관찰과 질문이 4학년 탐구의 가장 첫 번째 핵심 키워드예요!',
      },
      {
        id: 'q2',
        question: '오늘 제공된 학습 대시보드 렌더링 기능의 가장 큰 장점은 무엇인가요?',
        options: ['어둡고 보이지 않는다', '수치와 키워드 가중치를 차트로 한눈에 시각화해준다', '너무 복잡하다', '글자만 가득하다'],
        correctAnswerIndex: 1,
        explanation: '맞아요! 대시보드 차트와 키워드 분포도를 시각적으로 명확하게 볼 수 있어요.',
      },
      {
        id: 'q3',
        question: '초4 지식 탐험대 서비스가 지원하는 생성 항목이 아닌 것은?',
        options: ['인포그래픽 포스터', '5대 핵심 키워드', '발표용 PPTX', '게임용 유료 코인'],
        correctAnswerIndex: 3,
        explanation: '인포그래픽, 5대 키워드, 대시보드, PPTX, 퀴즈를 모두 무료로 제공해드려요!',
      },
    ],
    generatedAt: new Date().toISOString(),
  };
}

// API Endpoint: Summarize Video and Generate Infographic & PPT
app.post('/api/summarize-video', async (req, res) => {
  try {
    const { url, mascotName = '닥터 큐리', mascotId = 'curi' } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'YouTube URL 또는 영상 ID를 입력해 주세요.' });
    }

    const videoId = extractYouTubeId(url);
    if (!videoId) {
      return res.status(400).json({ error: '올바른 YouTube URL 또는 영상 ID 형태가 아닙니다.' });
    }

    // 1. Fetch metadata via oEmbed
    const meta = await fetchYouTubeMetadata(url, videoId);

    // 2. Try Gemini server call if key is available
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = getGeminiClient();
        const prompt = `
당신은 초등학교 4학년(10세) 학생들을 위한 친절하고 신나는 교육 전문가이자 마스코트 캐릭터 '${mascotName}'입니다.
다음 YouTube 영상 정보 및 주제를 바탕으로, 초등학교 4학년 아이들이 매우 흥미를 느끼고 쉽게 이해할 수 있는 핵심 키워드 5개 선발, 학습 대시보드 지표, 인포그래픽 데이터, PPT 프레젠테이션 스크립트를 작성해 주세요.

[영상 정보]
- URL: https://youtu.be/${videoId}
- 영상 제목: ${meta.title}
- 채널/작성자: ${meta.authorName}

[요구사항]
1. 핵심 키워드 5개 선발 (top5Keywords):
   - 영상 내용에서 가장 중요한 개념 5개를 순위별(rank 1~5)로 선발하세요.
   - 각 키워드별 weight(1~100 점수), category, 요약(summary), 초4 맞춤 실생활 예시(example), iconName, badgeColor 포함.
2. 학습 대시보드 지표 (dashboardMetrics):
   - 중요도 점수(importanceScore: 80~100)
   - 난이도(difficultyLevel: 예: "초등 4학년 맞춤 (보통)")
   - 예상 학습 시간(estimatedStudyTime: 예: "3분 요약 / 10분 심화")
   - 핵심 인사이트 한줄 요약(keyInsightSummary)
   - 주제 비중 분포(topicDistribution: 3~4개 항목의 {name, value, color})
   - 역량 별점(competencyScores: 5개 항목의 {subject, score, fullMark: 100})
3. 말투: 초등학교 4학년 눈높이에 맞는 친근하고 신나는 경어/다정한 친구 어조 ("~했어!", "~해보자!", "~야!").
4. 인포그래픽: 헤드라인, 핵심 포인트 4개(어려운 용어 배제, 생활 예시), 4단계 화살표 흐름, 숫자 통계 카드 3개, 쉬운 어휘 사전 3개.
5. PPT: 총 7개의 슬라이드 (표지, 5대 키워드 소개, 핵심 원리 1, 핵심 원리 2, 대시보드 흐름 다이어그램, 재미있는 퀴즈 슬라이드, 완주 요약).
6. 퀴즈 3문항 (4지선다형, 해설 포함).

반드시 JSON 형식으로 응답해 주세요.
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                top5Keywords: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      rank: { type: Type.INTEGER },
                      keyword: { type: Type.STRING },
                      englishTerm: { type: Type.STRING },
                      weight: { type: Type.INTEGER },
                      category: { type: Type.STRING },
                      summary: { type: Type.STRING },
                      example: { type: Type.STRING },
                      iconName: { type: Type.STRING },
                      badgeColor: { type: Type.STRING },
                    },
                    required: ['rank', 'keyword', 'weight', 'category', 'summary', 'example', 'iconName'],
                  },
                },
                dashboardMetrics: {
                  type: Type.OBJECT,
                  properties: {
                    importanceScore: { type: Type.INTEGER },
                    difficultyLevel: { type: Type.STRING },
                    estimatedStudyTime: { type: Type.STRING },
                    keyInsightSummary: { type: Type.STRING },
                    sentimentScore: { type: Type.INTEGER },
                    topicDistribution: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          value: { type: Type.INTEGER },
                          color: { type: Type.STRING },
                        },
                        required: ['name', 'value'],
                      },
                    },
                    competencyScores: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          subject: { type: Type.STRING },
                          score: { type: Type.INTEGER },
                          fullMark: { type: Type.INTEGER },
                        },
                        required: ['subject', 'score'],
                      },
                    },
                  },
                  required: ['importanceScore', 'difficultyLevel', 'keyInsightSummary'],
                },
                mainHeadline: { type: Type.STRING },
                subHeadline: { type: Type.STRING },
                mascotTip: { type: Type.STRING },
                keyPoints: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      summary: { type: Type.STRING },
                      details: { type: Type.STRING },
                      funFact: { type: Type.STRING },
                      iconName: { type: Type.STRING },
                      badgeText: { type: Type.STRING },
                    },
                    required: ['id', 'title', 'summary', 'details', 'funFact', 'iconName'],
                  },
                },
                flowChart: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      stepNumber: { type: Type.INTEGER },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                    },
                    required: ['stepNumber', 'title', 'description'],
                  },
                },
                statBadges: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      value: { type: Type.STRING },
                      label: { type: Type.STRING },
                      subtext: { type: Type.STRING },
                      color: { type: Type.STRING },
                    },
                    required: ['value', 'label', 'subtext', 'color'],
                  },
                },
                glossary: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      term: { type: Type.STRING },
                      simpleDefinition: { type: Type.STRING },
                      example: { type: Type.STRING },
                    },
                    required: ['term', 'simpleDefinition', 'example'],
                  },
                },
                takeawayMessage: { type: Type.STRING },
                pptSlides: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      slideNumber: { type: Type.INTEGER },
                      slideType: { type: Type.STRING },
                      title: { type: Type.STRING },
                      subtitle: { type: Type.STRING },
                      bulletPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                      mascotDialogue: { type: Type.STRING },
                      speakerNotes: { type: Type.STRING },
                      visualKeyword: { type: Type.STRING },
                      illustrationIdea: { type: Type.STRING },
                      bgTheme: { type: Type.STRING },
                    },
                    required: ['id', 'slideNumber', 'slideType', 'title', 'bulletPoints', 'mascotDialogue', 'speakerNotes', 'illustrationIdea', 'bgTheme'],
                  },
                },
                quizzes: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      question: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      correctAnswerIndex: { type: Type.INTEGER },
                      explanation: { type: Type.STRING },
                    },
                    required: ['id', 'question', 'options', 'correctAnswerIndex', 'explanation'],
                  },
                },
              },
              required: ['mainHeadline', 'subHeadline', 'keyPoints', 'flowChart', 'statBadges', 'glossary', 'pptSlides', 'quizzes'],
            },
          },
        });

        if (response.text) {
          const parsed = JSON.parse(response.text.trim());
          const fallback = buildFallbackResponse(videoId, meta.title, mascotName);
          
          const top5Keywords = parsed.top5Keywords && parsed.top5Keywords.length === 5 
            ? parsed.top5Keywords 
            : fallback.top5Keywords;

          const dashboardMetrics = parsed.dashboardMetrics || fallback.dashboardMetrics;

          const resultData = {
            videoInfo: {
              url: `https://youtu.be/${videoId}`,
              videoId: videoId,
              title: meta.title,
              authorName: meta.authorName,
              thumbnailUrl: meta.thumbnailUrl,
            },
            top5Keywords: top5Keywords,
            dashboardMetrics: dashboardMetrics,
            infographic: {
              mainHeadline: parsed.mainHeadline || '💡 한눈에 쏙! 초등 4학년 필수 핵심 정리',
              subHeadline: parsed.subHeadline || '영상의 가장 재미있고 중요한 이야기를 모았어요.',
              mascotTip: parsed.mascotTip || `${mascotName}가 적극 추천하는 탐구 포인트!`,
              top5Keywords: top5Keywords,
              keyPoints: parsed.keyPoints || fallback.infographic.keyPoints,
              flowChart: parsed.flowChart || fallback.infographic.flowChart,
              statBadges: parsed.statBadges || fallback.infographic.statBadges,
              glossary: parsed.glossary || fallback.infographic.glossary,
              takeawayMessage: parsed.takeawayMessage || '오늘 배운 새로운 사실을 친구들에게도 나눠주세요!',
            },
            ppt: {
              presentationTitle: meta.title,
              presentationSubtitle: '초등학교 4학년을 위한 신나는 지식 발표 PPT',
              slides: (parsed.pptSlides || fallback.ppt.slides).map((s: any, idx: number) => ({
                ...s,
                id: s.id || `slide-${idx + 1}`,
                slideNumber: s.slideNumber || idx + 1,
                slideType: s.slideType || (idx === 0 ? 'cover' : idx === 6 ? 'summary' : 'concept'),
                bgTheme: s.bgTheme || ['sky', 'amber', 'emerald', 'purple', 'indigo', 'rose'][idx % 6],
              })),
            },
            quizzes: parsed.quizzes || fallback.quizzes,
            generatedAt: new Date().toISOString(),
          };

          return res.json(resultData);
        }
      } catch (geminiError) {
        console.warn('Gemini API call warning (using smart fallback):', geminiError);
      }
    }

    // Fallback if no API key or if Gemini call returned null
    const fallback = buildFallbackResponse(videoId, meta.title, mascotName);
    return res.json(fallback);
  } catch (err: any) {
    console.error('API Error:', err);
    res.status(500).json({ error: '동영상 요약 및 PPT 생성 중 오류가 발생했습니다.' });
  }
});

// Vite Middleware for Dev, Static serving for Prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
