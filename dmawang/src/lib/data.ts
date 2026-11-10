const mainAwards = [
    { category: "2025 올해의 신인", winner: "올데이프로젝트" },
    { category: "2025 올해의 발견", winner: "이프아이" },
    { category: "2025 올해의 작곡가", winner: "테디" },
    { category: "2025 올해의 수록곡", winner: "하이홀스 (엔믹스)" },
    { category: "2025 올해의 신청곡", winner: "역성 (이승윤)" },
];

const grandAwards = [
    { category: "2025 올해의 아이돌", winner: "보이넥스트도어" },
    { category: "2025 올해의 노래", winner: "블루발렌타인 (엔믹스)" },
    { category: "2025 올해의 노래 (렁만픽)", winner: "\'전체 보기\'에 표기" },
    { category: "2025 올해의 앨범", winner: "Fe304: FORWARD (엔믹스)" },
    { category: "2025 올해의 앨범 (렁만픽)", winner: "\'전체 보기\'에 표기" },
];

import { type AboutSection } from '#lib/index.ts';

const aboutSections: AboutSection[] = [
    {
        id: "intro",
        title: "2025 올해의 신인",
        meta: ["혼성 그룹", "4세대"],
        entries: [
            {
                title: "올데이 프로젝트",
                thumbnail: "https://i.namu.wiki/i/1CG9hOnlyqR3FGfnQANz4V_xX0VoJZ8iClN4fLcPNluiVUizyCFljHfin6eMT0ahkMB3z4zkx0Xd9iO7_hsbFJcYF-qHdhAysG34qn2d00BOJbceqJPo9-oSwk3s_69aESP666xYqkGzc5knimUbXg.webp",
                externalUrl: "https://youtu.be/VjvzYjU1mY0?si=5vyjcZPpfsFn2HSY",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "올데이프로젝트는 단순한 자극형 퍼포먼스에 머무르지 않고 멤버 개개인의 캐릭터와 파트를 정교하게 설계한 맞춤형 트랙 구성으로 신인답지 않은 완성도를 보여줬다. 가볍고 패턴적인 사운드 위에 끊임없이 변주되는 비트와 리듬을 얹어 지루함을 걷어냈으며 퍼포먼스 중심의 영상 선택 역시 음악의 구조적 강점을 극대화했다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "투어스",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
];

export { mainAwards, grandAwards, aboutSections };
