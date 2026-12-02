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
                    "https://image.bugsm.co.kr/album/images/200/41214/4121434.jpg?version=20260306032521",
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
                    "https://image.bugsm.co.kr/album/images/200/207145/20714508.jpg?version=20261029131114",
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
                    "https://image.bugsm.co.kr/album/images/200/207092/20709260.jpg?version=20261029131020",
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
                        text: "QWER: 안녕 나의 슬픔",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
    {
        id: "intro5",
        title: "2025 올해의 신청곡",
        meta: ["남자", "솔로"],
        entries: [
            {
                title: "이승윤: 역성",
                thumbnail:
                    "https://image.bugsm.co.kr/album/images/200/41089/4108900.jpg?version=20261027053027",
                externalUrl: "https://youtu.be/QCHeVs1GvrE?si=XqY7_1gnodiQo4j0",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "이승윤 역성은 지난해 한국대중음악상을 휩쓸며 음악적 완성도를 증명한 지난 해 가장 인상적인 록 음악이다. 이는 뚜렷한 기승전결 위에 구축된 구조와 후렴에서 터져나오는 에너지가 분명한 곡이다. 이승윤 특유의 감정선이 자연스럽게 흐르는 전개와 앨범 전체의 서사를 관통하는 밀도 높은 가사는 곡의 몰입도를 한층 끌어올린다. 때문에 청자는 그의 감정에 자연스럽게 동화되고 점점 고조되는 에너지를 체감할 수 있다. 역성은 음악이 줄수 있는 청각적 쾌감을 극대화한 작품으로 이승윤의 록 음악이 도달한 하나의 정점을 보여준다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "피원하모니: I See U, 스트레이키즈 한: 1, 2, 3, 4, 5",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
    {
        id: "intro6",
        title: "2025 올해의 포텐셜",
        meta: ["남자", "4세대"],
        entries: [
            {
                title: "보이넥스트도어",
                thumbnail:
                    "https://image.bugsm.co.kr/album/images/200/41125/4112558.jpg?version=20250108011423",
                externalUrl: "https://namu.wiki/w/BOYNEXTDOOR",
                externalLabel: "나무위키에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "보이넥스트도어는 올해 분명히 자기 몫 이상을 해낸 팀이다. 등장부터 신인이라는 수식어가 무색할 정도로 음악 컨셉트 팀 컬러 전반에서 안정적인 성과를 보여줬고 그 행보를 인정받듯 현재는 대중과 팬덤 양쪽에서 동시에 반응을 이끌어낸 전무후무한 팀이다. 하지만 더 인상적인건 이 팀의 올해 활약이 정점처럼 느껴지지 않는다는 점이다. 이미 완성도 높은 결과를 냈음에도 불구하고 음악적 확장성 멤버 개개인의 성장과 콘셉트의 확장 여지가 여전히 또렷하다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "미야오",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
    {
        id: "intro7",
        title: "2025 올해의 퍼포먼스",
        meta: ["여자", "4세대"],
        entries: [
            {
                title: "제니: like JENNIE",
                thumbnail:
                    "https://image.bugsm.co.kr/album/images/200/41159/4115971.jpg?version=20261027053947",
                externalUrl: "https://youtu.be/JSFG-IE8n_c?si=buyJk2bSCKDGHbfr",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "퍼포먼스를 잘 모르는 사람이 봐도 이 무대는 처음부터 압도적이다. 강렬한 비트 위에 제니와 대규모 댄서들이 만들어내는 직선적인 군무 빠르게 변하는 스타일과 비주얼이 화면을 밀어붙인다. 화려한 안무와 칼같은 동선 속에서도 시선은 자연스럽게 제니에게 고정되고 무대의 에너지는 끝까지 떨어지지 않는다. 기술을 이해하지 않아도 비트 움직임 분위기만으로 멋있다고 느끼게 만드는 퍼포먼스. 그래서 이 무대는 설명이 필요없는 올해 가장 직관적인 퍼포먼스로 기억된다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "연준: GGUM",
                        tone: "gray",
                    },
                ],
            },
        ],
    },
];

const grandsSections: AboutSection[] = [
    {
        id: "intro1",
        title: "2025 올해의 아이돌",
        meta: ["남자", "4세대"],
        entries: [
            {
                title: "보이넥스트도어",
                thumbnail:
                    "https://image.bugsm.co.kr/album/images/200/41310/4131052.jpg?version=20251024004042",
                externalUrl: "https://namu.wiki/w/BOYNEXTDOOR",
                externalLabel: "나무위키에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "데뷔때부터 그 성과를 입증하듯 커리어하이의 커리어하이를 달성하던 보이넥스트도어는 올해 3번의 컴백에서 한번은 대중들에게 다가섰고 두번째는 그들의 음악이 무엇인지 공고히 했으며 세번째로는 마치 그 둘을 합친거같이 보넥도스러운 대중적인 음악으로 음원과 음반 모두 올해 음악 시장을 휩쓸었다. 아무리 포지션 구분이 흐려진 요즘 아이돌 씬이라지만 보이넥스트도어는 누가 보컬이고 랩 댄스가 강점인지 파악 하기 어려울 정도로 멤버 전원이 육각형 아이돌이다. 이들에게 꾸준히 언급되는 안정적인 라이브와 화려한 퍼포먼스는 올해 룰라팔루자 시카고 무대를 통해 더욱 뚜렷하게 증명됐고 글로벌 아이돌로의 입지 역시 함께 확장했다. 그결과로 보이넥스트도어의 올해는 성과와 성장 모두에서 가장 또렷하게 기억될 한 해라고 할만하다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "없음",
                        tone: "gray",
                    },
                ],
                candidates: [
                    {
                        title: "엔믹스",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41299/4129960.jpg?version=20261029063739",
                    },
                    {
                        title: "보이넥스트도어",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41310/4131052.jpg?version=20251024004042",
                    },
                    {
                        title: "스트레이키즈",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/207497/20749731.jpg?version=20261029131651",
                    },
                    {
                        title: "올데이프로젝트",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41335/4133502.jpg?version=20260212011611",
                    },
                    {
                        title: "아이브",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41130/4113098.jpg?version=20261027053440",
                    },
                ],
            },
        ],
    },
    {
        id: "intro2",
        title: "2025 올해의 노래",
        meta: ["여자", "4세대"],
        entries: [
            {
                title: "엔믹스: Blue Valentine",
                thumbnail:
                    "https://image.bugsm.co.kr/album/images/200/41299/4129960.jpg?version=20261029063739",
                externalUrl: "https://youtu.be/EmeW6li6bbo?si=Tqh4eHj_wvOpkF-O",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "2025년에 수없이 많은 K-POP 곡이 쏟아졌지만 끝까지 가장 편안하게 그리고 가장 오래 귀에 남아있던 노래는 블루 발렌타인이었다. 이 곡은 듣는 이를 설득하려 들지 않는다. 대신 자연스럽게 있고 반복 재생을 요구하며 결국 하나의 기준이 된다. 엔믹스는 이 노래를 통해 실험의 단계를 지나 자신들의 음악을 가장 듣기 좋은 형태로 완성했다. 보컬은 기능이 아니라 감정이 되었고 구조는 전략이 아니라 흐름이 되었다. 그결과 블루 발렌타인은 화제성이나 순간적인 중독을 넘어 2025년 통틀어 가장 부담없이 손이 가고 가장 신뢰할 수 있었던 노래로 남았다. 올해 발표된 수많은 곡들 가운데 가장 듣기 좋았던 곡은 바로 이노래다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "에스파 - Armageddon",
                        tone: "gray",
                    },
                ],
                candidates: [
                    {
                        title: "올데이프로젝트: Famous",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41214/4121434.jpg?version=20260306032521",
                    },
                    {
                        title: "엔믹스: 블루 발렌타인",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41299/4129960.jpg?version=20261029063739",
                    },
                    {
                        title: "코르티스: What You Want",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41249/4124997.jpg?version=20250929000003",
                    },
                    {
                        title: "아이브: REBEL HEART",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41130/4113098.jpg?version=20261027053440",
                    },
                    {
                        title: "보이넥스트도어: 오늘만 I LOVE YOU",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41125/4112558.jpg?version=20250108011423",
                    },
                ],
            },
        ],
    },
    {
        id: "intro3",
        title: "2025 올해의 앨범",
        meta: ["여자", "4세대"],
        entries: [
            {
                title: "엔믹스: Fe3O4 FORWARD",
                thumbnail:
                    "https://image.bugsm.co.kr/album/images/200/207092/20709260.jpg?version=20261029131020",
                externalUrl: "https://youtu.be/DafpkGlehbY?si=VZfXPaPJScRxYTeX",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "이 EP는 타이틀과 수록곡의 경계가 사실상 무의미하게 느껴질 만큼 거의 모든 트랙이 같은 무게감으로 다가오는 앨범이다. 정규 1집이 엔믹스의 세계를 확장한 작품이었다면 이 EP는 그 세계가 처음으로 정착한 기록이다. 그동안 이어온 장르 전환과 보컬 중심의 MIXX POP은 이 앨범에 이르러 더 이상 설명이 필요없는 하나의 장르가 되었고 각기 다른 수록곡들은 하나의 방향으로 수렴하며 엔믹스다운 음악이 무엇인지 명확히 정의했다. 그리하여 나는 실험이 아닌 완성의 순간을 포착한 이 EP를 올해의 앨범으로 선정한다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "데이식스 - Fourever",
                        tone: "gray",
                    },
                ],
                candidates: [
                    {
                        title: "코르티스: COLOR OUTSIDE THE LINES",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41249/4124997.jpg?version=20250929000003",
                    },
                    {
                        title: "엔믹스: Blue Valentine",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41299/4129960.jpg?version=20261029063739",
                    },
                    {
                        title: "라이즈: ODYSSEY",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41186/4118686.jpg?version=20261027054435",
                    },
                    {
                        title: "엔믹스: Fe3O4 FORWARD",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/207092/20709260.jpg?version=20261029131020",
                    },
                    {
                        title: "제니: Ruby",
                        thumbnail:
                            "https://image.bugsm.co.kr/album/images/200/41159/4115971.jpg?version=20261027053947",
                    },
                ],
            },
        ],
    },
    {
        id: "intro4",
        title: "2025 올해의 뮤비",
        meta: ["여자", "4세대"],
        entries: [
            {
                title: "키키: I DO ME",
                thumbnail: "https://image.bugsm.co.kr/album/images/200/41150/4115087.jpg?version=20261027053755",
                externalUrl: "https://youtu.be/hAEfi_SKTEU?si=4pMbhRoxwmP7Jf-T",
                externalLabel: "YouTube에서 보기 →",
                records: [
                    {
                        type: "내용",
                        text: "모두가 아이돌 뮤직비디오를 화려한 CG나 복잡한 세계관에 치중할때 키키의 I DO ME는 자연 풍경 속에서 멤버들이 자유롭게 뛰노는 장면을 내세웠다. 그것도 신인의 첫 인사로 선보인 무려 선공개 뮤직 비디오라는 점에서 이 선택은 신선함을 넘어 파격에 가까웠다. 이러한 뮤직비디오는 재치 있는 가사와 신인답지 않은 음악색 귀가 편한 멜로디와 더해져 보고 듣는 내내 부담 없는 곡을 완성시켰다. 자연스러움 속에서 빛나는 독창성 그게 바로 I DO ME를 올해의 뮤직 비디오로 뽑은 이유다.",
                        tone: "blue",
                    },
                    {
                        type: "지난 수상",
                        text: "에스파 - Armageddon",
                        tone: "gray",
                    },
                ],
                candidates: [
                    {
                        title: "제니: ZEN",
                        thumbnail: "https://image.bugsm.co.kr/album/images/200/41159/4115971.jpg?version=20261027053947",
                    },
                    {
                        title: "키키: I DO ME",
                        thumbnail: "https://image.bugsm.co.kr/album/images/200/41150/4115087.jpg?version=20261027053755",
                    },
                    {
                        title: "블랙핑크: 뛰어",
                        thumbnail: "https://image.bugsm.co.kr/album/images/200/41229/4122947.jpg?version=20250712005750",
                    },
                    {
                        title: "화사: Good Goodbye",
                        thumbnail: "https://image.bugsm.co.kr/album/images/200/41305/4130508.jpg?version=20261027055217",
                    },
                    {
                        title: "엔믹스: Blue Valentine",
                        thumbnail: "https://image.bugsm.co.kr/album/images/200/41299/4129960.jpg?version=20261029063739",
                    }
                ],
            },
        ],
    },
];

export { mainAwards, grandAwards, aboutSections, grandsSections };
