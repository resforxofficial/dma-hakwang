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
    { category: "2025 올해의 노래 (렁만픽)", winner: "\'렁만픽 목록\'에 표기" },
    { category: "2025 올해의 앨범", winner: "Fe304: FORWARD (엔믹스)" },
    { category: "2025 올해의 앨범 (렁만픽)", winner: "\'렁만픽 목록\'에 표기" },
];

import { type AboutSection } from "#lib/index.ts";

const aboutSections: AboutSection[] = [
    {
        id: "intro1",
        title: "2025 올해의 신인",
        meta: ["혼성", "4세대"],
        entries: [
            {
                title: "올데이 프로젝트",
                thumbnail:
                    "https://i.namu.wiki/i/1CG9hOnlyqR3FGfnQANz4V_xX0VoJZ8iClN4fLcPNluiVUizyCFljHfin6eMT0ahkMB3z4zkx0Xd9iO7_hsbFJcYF-qHdhAysG34qn2d00BOJbceqJPo9-oSwk3s_69aESP666xYqkGzc5knimUbXg.webp",
                externalUrl: "https://youtu.be/VjvzYjU1mY0?si=5vyjcZPpfsFn2HSY",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "올데이프로젝트는 단순한 자극형 퍼포먼스에 머무르지 않고 멤버 개개인의 캐릭터와 파트를 정교하게 설계한 맞춤형 트랙 구성으로 신인답지 않은 완성도를 보여줬다. 가볍고 패턴적인 사운드 위에 끊임없이 변주되는 비트와 리듬을 얹어 지루함을 걷어냈으며 퍼포먼스 중심의 영상 선택 역시 음악의 구조적 강점을 극대화했다. 그결과 대중성과 디테일을 동시에 잡아낸 올해의 신인으로서 설득력 있는 존재감을 증명했다.",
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
    {
        id: "intro2",
        title: "2025 올해의 발견",
        meta: ["여자", "4세대"],
        entries: [
            {
                title: "이프아이",
                thumbnail:
                    "https://i.namu.wiki/i/2Izm9LH40RHNAuDM5THxGCBxkfZr2sSQiNTlMAW0rLr7ug8Yq8qlUE8cqmnEmw4ItMT9M4GzFhtQlnRQiHrKROS0YSvhX4T9YWjdTrVtOR97GFTLLLxrzXdB3sv_j3o5h2ZdEwgA9_KU0GbweV5JKw.webp",
                externalUrl: "https://youtu.be/I_msu2-4UAU?si=Lyba1KglZTv3gwf3",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "이프아이는 신인 특유의 과잉된 설정 대신 요즘 감각이 뭔지를 정확히 알고 데뷔한 팀이다. 음악과 퍼포먼스가 과하게 튀지 않으면서도 팀 고유의 색은 분명하고 콘셉트를 설명하려 애쓰기보다 자연스럽게 보여주는 방식 그리고 멤버 각자의 개성이 하나의 톤으로 정리된 점이 오히려 이 팀의 오리지널리티를 형성한다. 이프아이는 가능성보다 감각으로 기억될 올해 가장 눈에 띄는 발견이다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "이세계아이돌",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
    {
        id: "intro3",
        title: "2025 올해의 작곡가",
        meta: ["남자", "솔로"],
        entries: [
            {
                title: "테디",
                thumbnail:
                    "https://upload.wikimedia.org/wikipedia/commons/2/23/TheBlackLabel_logo.jpg?utm_source=ko.wikipedia.org&utm_campaign=index&utm_content=thumbnail_unscaled",
                externalUrl:
                    "https://namu.wiki/w/%ED%85%8C%EB%94%94(%EC%9B%90%ED%83%80%EC%9E%84)",
                externalLabel: "나무위키에서 보기  →",
                records: [
                    {
                        type: "내용",
                        text: "테디는 올해의 작곡가라는 말이 가장 자연스럽게 어울리는 이름이다. 그는 2025년 한 해 동안 결과로 자신의 위치를 증명했다. 올데이프로젝트의 곡들로 아이돌 팝의 최전선에서 대중성과 완성도를 동시에 입증했고 이 과정에서 곡들은 잘 만든 기획곡이 아니라 작곡가의 색이 분명한 히트곡으로 소비됐다. 여기에 넷플릭스 오리지널 애니메이션 케이팝 데몬 헌터스 OST 골든의 전세계적 흥행은 케이팝 작곡가가 글로벌 컨텐츠 안에서 어디까지 확장할 수 있는지를 명확히 보여준 사례였다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "켄지",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
    {
        id: "intro4",
        title: "2025 올해의 수록곡",
        meta: ["여자", "4세대"],
        entries: [
            {
                title: "엔믹스: High Horse",
                thumbnail:
                    "https://i.namu.wiki/i/2Q8ks5L4onVl_Fpf6blQ4p00jB4RygiCJPK_7wRnlC9USjmLWWaEaPoJgzDZA1wFtw4Y_kKvOU_PdS8aFH_kdnFI52F66I0AJXEW3-D1WUp_WYDhYSLqtBUZ9J7Vk6kTGR6lZokkYZ8-CmMOwQcHhQ.webp",
                externalUrl: "https://youtu.be/jy0qJC6IbgY?si=8a9f7YrbNSDGNSPu",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "High Horse는 수록곡이라는 단어가 더이상 부차적 트랙이 아님을 증명한 작품이다. 절제된 피아노 라인 위로 쌓아올린 보컬은 테크닉을 내세우기보다 감정의 밀도로 승부하고 곡 전반에 흐르는 긴장과 여백은 듣는 이를 자연스럽게 곡 안으로 끌어당긴다. 엔믹스의 뛰어난 보컬 역량은 여기서 가장 성숙한 형태로 발현되며 실험성과 대중성 사이의 균형 역시 놀랍도록 정확하다. High Horse는 앨범의 흐름을 지탱하는 수록곡을 넘어 한 해의 완성도를 정의하는 기준점이 된 곡이다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "QWER - 안녕 나의 슬픔",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
    {
        id: "intro",
        title: "",
        meta: ["", ""],
        entries: [
            {
                title: "",
                thumbnail: "",
                externalUrl: "",
                externalLabel: "",
                records: [
                    {
                        type: "",
                        text: "",
                        tone: "blue",
                    },
                    {
                        type: "",
                        text: "",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
];

export { mainAwards, grandAwards, aboutSections };
