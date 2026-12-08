<script lang="ts">
  import type { AboutSection } from "#lib/index.ts";
  import { aboutSections, grandsSections } from "#lib/data.ts";
  import { twofourSection } from "#lib/dtwo.ts";
  import { grandTwoFour } from "#lib/dthree.ts";
  import "#lib/css/dogod.css";
  import pret from "#lib/songs/pret.json";

  type YearData = {
    main: AboutSection[];
    grand: AboutSection[];
  };
  type CatalogSong = (typeof pret.songs)[number];
  const songCatalogByYear: Record<string, CatalogSong[]> = {
    "2024": pret.songs,
    "2025": pret.songs,
  };

  // 연도별 데이터 연결
  // 현재 mainSections / grandsSections는 2025년 데이터로 임시 연결
  const yearData: Record<string, YearData> = {
    "2024": {
      main: grandTwoFour,
      grand: twofourSection,
    },
    "2025": {
      main: aboutSections,
      grand: grandsSections,
    },
  };

  const years = Object.keys(yearData);

  let selectedYear = $state<string | null>(null);
  let showResult = $state(false);
  let selectedSongs = $state<Record<string, CatalogSong | null>>({});
  let searchQueries = $state<Record<string, string>>({});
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

  function normalizeText(value: string) {
    return value.toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
  }

  function getSongResults(query: string) {
    if (!selectedYear || !query.trim()) return [];

    const songs = songCatalogByYear[selectedYear] ?? [];
    const keyword = normalizeText(query);

    return songs
      .filter((song) => {
        const fields = [
          song.title,
          song.artist,
          song.album ?? "",
          ...song.aliases,
        ];

        return fields.some((field) => normalizeText(field).includes(keyword));
      })
      .slice(0, 8);
  }

  function selectSong(key: string, song: CatalogSong) {
    selectedSongs[key] = song;
    searchQueries[key] = "";
  }

  function selectYear(year: string) {
    selectedYear = year;
    showResult = false;
    selectedSongs = {};
    searchQueries = {};
  }

  function resetDraft() {
    selectedSongs = {};
    searchQueries = {};
    showResult = false;
  }

  function backToYears() {
    selectedYear = null;
    showResult = false;
    selectedSongs = {};
    searchQueries = {};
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

                {#if selectedSongs[key]}
                  {@const song = selectedSongs[key]}

                  <div class="make-result-selected">
                    {#if song.thumbnail}
                      <img src={song.thumbnail} alt="" />
                    {/if}

                    <div>
                      <strong>{song.title}</strong>
                      <span>{song.artist}</span>
                    </div>
                  </div>
                {:else}
                  <p>선택된 곡이 없습니다.</p>
                {/if}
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

                  {#if selectedSongs[key]}
                    {@const song = selectedSongs[key]}

                    <div class="make-selected-song">
                      {#if song.thumbnail}
                        <img src={song.thumbnail} alt="" />
                      {/if}

                      <div class="make-selected-info">
                        <strong>{song.title}</strong>
                        <span>{song.artist}</span>
                        <small>{song.album ?? "앨범 정보 없음"}</small>
                      </div>

                      <button
                        type="button"
                        onclick={() => {
                          selectedSongs[key] = null;
                          searchQueries[key] = "";
                        }}
                      >
                        변경
                      </button>
                    </div>
                  {:else}
                    <input
                      id={key}
                      type="text"
                      value={searchQueries[key] ?? ""}
                      oninput={(event) => {
                        searchQueries[key] = event.currentTarget.value;
                      }}
                      placeholder="곡 제목 또는 아티스트 검색..."
                      autocomplete="off"
                    />

                    {#if searchQueries[key]?.trim()}
                      {@const results = getSongResults(searchQueries[key])}

                      <div class="make-search-results">
                        {#if results.length > 0}
                          {#each results as song (song.id)}
                            <button
                              type="button"
                              class="make-search-item"
                              onclick={() => selectSong(key, song)}
                            >
                              {#if song.thumbnail}
                                <img src={song.thumbnail} alt="" />
                              {:else}
                                <div class="make-no-thumbnail">♪</div>
                              {/if}

                              <div class="make-search-info">
                                <strong>{song.title}</strong>
                                <span>{song.artist}</span>
                                <small>
                                  {song.album ?? "앨범 정보 없음"}
                                </small>
                              </div>

                              <span class="make-search-rank">
                                {song.rank}위
                              </span>
                            </button>
                          {/each}
                        {:else}
                          <p class="make-no-results">검색 결과가 없습니다.</p>
                        {/if}
                      </div>
                    {/if}
                  {/if}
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
