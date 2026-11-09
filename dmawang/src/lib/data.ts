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

const aboutGroups = [
    {
        id: "group-1",
        items: Array.from({ length: 5 }, (_, i) => ({
            id: `first-${i}`,
            name: "누구누구",
            description:
                "이곳에는 인물이나 콘텐츠에 대한 긴 소개 글이 들어갑니다. 글이 길어지면 자연스럽게 다음 줄로 넘어가며 여러 줄로 표시됩니다. 실제 소개 내용을 이곳에 작성하면 됩니다.",
        })),
    },
    {
        id: "group-2",
        items: Array.from({ length: 5 }, (_, i) => ({
            id: `second-${i}`,
            name: "누구누구",
            description:
                "두 번째 블록의 소개 내용입니다. 이곳에도 인물이나 콘텐츠에 대한 긴 설명을 작성할 수 있습니다.",
        })),
    },
];

const aboutGroups2 = [
    {
        id: "group-1",
        items: [
            {
                id: "first-1",
                name: "누구누구",
                thumbnail: "/images/about/person1.jpg",
                description: "소개 내용이 들어가는 영역입니다."
            },
            {
                id: "first-2",
                name: "누구누구",
                thumbnail: "/images/about/person2.jpg",
                description: "두 번째 소개 내용입니다."
            }
        ]
    }
];

export { mainAwards, grandAwards, aboutGroups, aboutGroups2 };
