export interface PresetVideo {
  id: string;
  title: string;
  category: string;
  url: string;
  badge: string;
  description: string;
}

export const PRESET_VIDEOS: PresetVideo[] = [
  {
    id: 'JNVaBKBUrcA',
    title: '★ 추천 영상: [초4 강력 추천] 신비한 탐험과 지식의 원리',
    category: '과학/지식',
    url: 'https://youtu.be/JNVaBKBUrcA?si=RKnrWvfq4bKQcISU',
    badge: '사용자 추천 1위',
    description: '요청하신 영상의 핵심 비밀을 초4 맞춤 인포그래픽과 PPT로 3분 완성!',
  },
  {
    id: 'space_earth',
    title: '지구와 달의 숨겨진 운동 원리 (초4 과학교과 연계)',
    category: '우주/과학',
    url: 'https://www.youtube.com/watch?v=libKVRa074s',
    badge: '교과 연계',
    description: '낮과 밤이 생기는 이유와 달의 모양 변화를 캐릭터와 쉽게 알아봐요.',
  },
  {
    id: 'ai_future',
    title: '인공지능 로봇은 어떻게 스스로 생각할까?',
    category: '미래기술',
    url: 'https://www.youtube.com/watch?v=2ePf9rue1Ao',
    badge: '인기 지식',
    description: '챗GPT와 AI 기술이 우리 삶을 바꾸는 신신기한 미래 이야기를 정리했어요.',
  },
  {
    id: 'ocean_life',
    title: '심해 1,000m에는 어떤 괴물 생물이 살고 있을까?',
    category: '자연/생태',
    url: 'https://www.youtube.com/watch?v=UbS1x0eIe14',
    badge: '호기심 폭발',
    description: '빛이 전혀 들지 않는 어두운 바닷속 신비한 심해 생물들의 살벌한 생존기!',
  },
];
