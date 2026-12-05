<script lang="ts">
  import type { AboutSection, AboutEntry } from "#lib/index.ts";
  import { aboutSections, grandsSections } from "#lib/data.ts";
  import "#lib/css/dogod.css";

  type YearData = {
    main: AboutSection[];
    grand: AboutSection[];
  };

  // 연도별 데이터 연결
  // 현재 mainSections / grandsSections는 2025년 데이터로 임시 연결
  const yearData: Record<string, YearData> = {
    "2024": {
      main: [],
      grand: [],
    },
    "2025": {
      main: aboutSections,
      grand: grandsSections,
    },
  };

  const years = Object.keys(yearData);

  let selectedYear = $state<string | null>(null);
  let showResult = $state(false);

  let draftSongs = $state<Record<string, string>>({});

  let currentData = $derived(selectedYear ? yearData[selectedYear] : null);

  let groupList = $derived(
    currentData
      ? [
          {
            key: "grand" as const,
            title: "대상",
            sections: currentData.grand,
          },
          {
            key: "main" as const,
            title: "본상",
            sections: currentData.main,
          },
        ]
      : [],
  );

  // 각 수상 항목의 고유 키
  function getEntryKey(group: string, sectionId: string, index: number) {
    return `${group}-${sectionId}-${index}`;
  }

  // 기존 수상곡 기본값 가져오기
  function getInitialSong(entry: AboutEntry) {
    const record = entry.records.find((item) =>
      /수상곡|곡|노래/i.test(item.type),
    );

    return record?.text ?? "";
  }

  // 초안 초기화
  function createDraft(data: YearData) {
    const result: Record<string, string> = {};

    const groups = [
      ["grand", data.grand],
      ["main", data.main],
    ] as const;

    for (const [group, sections] of groups) {
      sections.forEach((section) => {
        section.entries.forEach((entry, index) => {
          const key = getEntryKey(group, section.id, index);
          result[key] = getInitialSong(entry);
        });
      });
    }

    return result;
  }

  // 연도 선택
  function selectYear(year: string) {
    selectedYear = year;
    showResult = false;
    draftSongs = createDraft(yearData[year]);
  }

  // 초기화
  function resetDraft() {
    if (!selectedYear) return;

    draftSongs = createDraft(yearData[selectedYear]);
    showResult = false;
  }

  // 연도 선택 화면으로 돌아가기
  function backToYears() {
    selectedYear = null;
    showResult = false;
    draftSongs = {};
  }
</script>

<svelte:head>
  <title>직접 해보기 | DMA 아카이브</title>
</svelte:head>

<main class="make-page">
  {#if !selectedYear}
    <!-- 연도 선택 -->

    <header class="make-header">
      <span>MY DMA AWARDS</span>
      <h1>나만의 시상식 만들기</h1>
      <p>원하는 연도를 선택하고 나만의 수상 결과를 만들어보세요.</p>
    </header>

    <div class="make-year-list">
      {#each years as year}
        <button class="make-year-item" onclick={() => selectYear(year)}>
          <strong>{year}</strong>
          <span>나만의 시상식 만들기</span>
          <span class="make-arrow">→</span>
        </button>
      {/each}
    </div>
  {:else if showResult}
    <!-- 결과 미리보기 -->

    <header class="make-header">
      <span>MY DMA AWARDS</span>
      <h1>{selectedYear} 나만의 DMA</h1>
      <p>내가 직접 선정한 수상 결과입니다.</p>
    </header>

    {#each groupList as group}
      <section class="make-result-section">
        <h2>{group.title}</h2>

        {#each group.sections as section}
          <div class="make-result-group">
            <h3>{section.title}</h3>

            {#each section.entries as entry, index}
              {@const key = getEntryKey(group.key, section.id, index)}

              <article class="make-result-item">
                <div class="make-result-info">
                  <strong>{entry.title}</strong>

                  {#if entry.subtitle}
                    <span>{entry.subtitle}</span>
                  {/if}
                </div>

                <p>
                  {draftSongs[key] || "선택된 곡이 없습니다."}
                </p>
              </article>
            {/each}
          </div>
        {/each}
      </section>
    {/each}

    <div class="make-actions">
      <button
        class="make-button secondary"
        onclick={() => (showResult = false)}
      >
        수정하기
      </button>

      <button class="make-button" onclick={backToYears}> 처음으로 </button>
    </div>
  {:else}
    <!-- 수상곡 편집 -->

    <header class="make-header">
      <span>MY DMA AWARDS</span>
      <h1>{selectedYear} 나만의 시상식</h1>
      <p>각 부문에 어울리는 곡을 직접 선택해보세요.</p>
    </header>

    {#each groupList as group}
      <section class="make-edit-section">
        <div class="make-section-heading">
          <h2>{group.title}</h2>
          <span>
            {group.sections.reduce(
              (total, section) => total + section.entries.length,
              0,
            )}개 부문
          </span>
        </div>

        {#each group.sections as section}
          <div class="make-edit-group">
            <h3>{section.title}</h3>

            {#if section.meta.length > 0}
              <div class="make-meta">
                {#each section.meta as meta}
                  <span>{meta}</span>
                {/each}
              </div>
            {/if}

            {#each section.entries as entry, index}
              {@const key = getEntryKey(group.key, section.id, index)}

              <article class="make-entry">
                <div class="make-entry-info">
                  {#if entry.thumbnail}
                    <img src={entry.thumbnail} alt={entry.title} />
                  {/if}

                  <div>
                    <strong>{entry.title}</strong>

                    {#if entry.subtitle}
                      <span>{entry.subtitle}</span>
                    {/if}
                  </div>
                </div>

                <div class="make-entry-input">
                  <label for={key}>나의 수상곡</label>

                  <input
                    id={key}
                    type="text"
                    bind:value={draftSongs[key]}
                    placeholder="곡 제목 또는 아티스트를 입력하세요."
                  />
                </div>
              </article>
            {/each}
          </div>
        {/each}
      </section>
    {/each}

    <div class="make-actions">
      <button class="make-button secondary" onclick={resetDraft}>
        초기화
      </button>

      <button class="make-button" onclick={() => (showResult = true)}>
        결과 확인하기 →
      </button>
    </div>
  {/if}
</main>
