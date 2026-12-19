// 차 분류·종류 소개 (화면 표시용). 일반적인 사실만, 과장 없이 쓴다.
// color는 우린 찻물 색의 근사값, slug는 주소 끝(#longjing)에 쓰는 이름.
import type { TeaType } from './types.ts';

export interface TeaInfo { type: TeaType; zh: string; slug: string; color: string; hint: string; desc: string }
export interface Family { name: string; desc: string; types: TeaInfo[] }

export const FAMILIES: Family[] = [
  {
    name: '녹차',
    desc: '녹차는 찻잎을 덖거나 쪄서 발효를 막은 차. 풋풋한 풀 향과 산뜻한 맛이 난다.',
    types: [
      { type: '서호용정', zh: '西湖龙井', slug: 'longjing', color: '#d8d77f', hint: '고소한 콩 향, 납작한 잎',
        desc: '저장성 항저우 서호 일대의 녹차. 솥에 눌러 덖어 잎이 납작하고, 볶은 콩 같은 고소한 향이 난다.' },
      { type: '벽라춘', zh: '碧螺春', slug: 'biluochun', color: '#dfe39a', hint: '말린 잎, 꽃·과일 향',
        desc: '장쑤성 쑤저우 둥팅산의 녹차. 가는 잎이 소라처럼 돌돌 말려 있고 산뜻한 꽃·과일 향이 난다. 솜털이 많아 찻물이 조금 뿌옇다.' },
      { type: '황산모봉', zh: '黄山毛峰', slug: 'maofeng', color: '#d6cf74', hint: '솜털 싹, 맑은 향',
        desc: '안후이성 황산의 녹차. 솜털 덮인 싹과 어린잎으로 만들고, 향이 맑고 뒷맛이 달다.' },
      { type: '태평후괴', zh: '太平猴魁', slug: 'houkui', color: '#c9cf6a', hint: '길고 납작한 큰 잎',
        desc: '안후이성 황산 타이핑 지역의 녹차. 길고 납작하게 눌린 큰 잎이 특징이고, 난초 같은 향에 여러 번 우려도 맛이 남는다.' },
      { type: '육안과편', zh: '六安瓜片', slug: 'guapian', color: '#c2c95c', hint: '잎만 덖은 진한 맛',
        desc: '안후이성 류안의 녹차. 싹과 줄기를 떼고 잎만 덖어 만들어, 다른 녹차보다 맛이 진하고 구수하다.' },
    ],
  },
  {
    name: '백차',
    desc: '백차는 덖거나 비비지 않고 시들려 말린 차. 맛이 순하고 은은하게 달다.',
    types: [
      { type: '푸딩 백차', zh: '福鼎白茶', slug: 'baicha', color: '#e5cc84', hint: '싹과 잎, 순한 단맛',
        desc: '푸젠성 푸딩의 백차. 백모단·수미처럼 싹과 잎을 함께 쓰고 맛이 순하고 달큰하다. 눌러 굳힌 병차도 많다.' },
      { type: '백호은침', zh: '白毫银针', slug: 'yinzhen', color: '#efe7b5', hint: '흰 솜털 싹만',
        desc: '흰 솜털 덮인 싹만 따서 만든 백차. 찻물이 아주 연하고, 맛이 순하며 은은한 단맛이 난다.' },
    ],
  },
  {
    name: '화차',
    desc: '화차는 찻잎에 꽃향기를 배게 한 차. 차보다 꽃향이 먼저 느껴진다.',
    types: [
      { type: '자스민차', zh: '茉莉花茶', slug: 'jasmine', color: '#e8d68a', hint: '녹차에 자스민 꽃향',
        desc: '녹차 잎에 자스민 꽃을 여러 번 섞어 향을 배게 한 차. 꽃향이 진하고, 중국 북쪽에서 특히 많이 마신다.' },
    ],
  },
  {
    name: '우롱차',
    desc: '우롱차는 반쯤 발효한 차. 꽃향이 나는 가벼운 것부터 구운 향이 나는 진한 것까지 폭이 넓다.',
    types: [
      { type: '철관음', zh: '铁观音', slug: 'tieguanyin', color: '#dcbf52', hint: '둥근 잎, 난초 같은 꽃향',
        desc: '푸젠성 안시의 우롱차. 둥글게 말린 잎이 우리면 펴지고, 난초 같은 꽃향이 난다. 덜 볶은 청향형과 많이 볶은 농향형이 있다.' },
      { type: '대홍포', zh: '大红袍', slug: 'dahongpao', color: '#b0601f', hint: '구운 향, 묵직한 맛',
        desc: '푸젠성 우이산의 바위 차(암차). 숯불에 여러 번 구워 구운 향과 묵직한 맛이 난다.' },
      { type: '봉황단총', zh: '凤凰单丛', slug: 'dancong', color: '#cf9a3a', hint: '진한 꿀·꽃 향',
        desc: '광둥성 차오저우 펑황산의 우롱차. 꿀·꽃·과일 향이 진하고, 밀란향처럼 향 이름을 붙여 나눠 판다.' },
    ],
  },
  {
    name: '홍차',
    desc: '홍차는 완전히 발효한 차. 떫은맛이 적고 꿀·과일 같은 단 향이 난다.',
    types: [
      { type: '기문홍차', zh: '祁门红茶', slug: 'keemun', color: '#a5361a', hint: '꿀·과일 향',
        desc: '안후이성 치먼의 홍차. 꿀과 과일을 닮은 향이 나고, 그대로 마시거나 우유를 넣어 마신다.' },
      { type: '정산소종', zh: '正山小种', slug: 'lapsang', color: '#8c2c16', hint: '솔 연기 향',
        desc: '푸젠성 우이산 퉁무관 일대의 홍차. 소나무 연기로 말린 전통 방식은 훈연 향이 나고, 연기 없이 만든 것은 단맛이 돈다.' },
      { type: '금준미', zh: '金骏眉', slug: 'jinjunmei', color: '#c0602a', hint: '싹으로 만든 꿀 향 홍차',
        desc: '정산소종 산지에서 싹만 따서 만든 홍차. 연기 향 없이 꿀·고구마 같은 단 향이 난다. 2000년대에 처음 나왔다.' },
    ],
  },
  {
    name: '흑차',
    desc: '흑차는 찻잎을 쌓아 띄우는 후발효를 거친 차. 맛이 부드럽고 묵직하다.',
    types: [
      { type: '안화흑차', zh: '安化黑茶', slug: 'anhua', color: '#6b3216', hint: '부드럽고 묵직한 맛',
        desc: '후난성 안화의 흑차. 벽돌·기둥 모양으로 굳힌 것이 많고, 끓이듯 진하게 우려도 쓴맛이 적다.' },
    ],
  },
  {
    name: '보이차',
    desc: '보이차는 윈난성 대엽종 찻잎으로 만든 차. 눌러 굳힌 병차가 많고, 생차와 숙차로 나뉜다.',
    types: [
      { type: '보이차 생차', zh: '普洱生茶', slug: 'sheng', color: '#c99a34', hint: '쌉쌀하고 산뜻함',
        desc: '햇볕에 말린 찻잎을 눌러 만든 보이차. 새 차는 쌉쌀하고 산뜻하며, 오래 두면 맛이 부드럽게 변한다.' },
      { type: '보이차 숙차', zh: '普洱熟茶', slug: 'shou', color: '#4a1c0e', hint: '진하고 부드러운 맛',
        desc: '찻잎을 쌓아 빠르게 발효시킨 보이차. 찻물이 검붉고 맛이 진하고 부드럽다. 새 차는 묵은 냄새가 날 수 있다.' },
    ],
  },
];
