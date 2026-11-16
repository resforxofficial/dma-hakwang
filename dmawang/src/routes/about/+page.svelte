<script lang="ts">
  const awardYears = [2024, 2025];
  import "#lib/css/megaato.css";
  import "#lib/css/mdq.css";
</script>

<main class="about-page">
  <section class="award-year-select">
    <header class="award-year-header">
      <span class="award-year-eyebrow">AWARDS ARCHIVE</span>
      <h1>본상 목록</h1>
      <p>원하는 연도의 시상 종목을 선택하세요.</p>
    </header>

    <nav class="award-year-list">
      {#each awardYears as year}
        <a class="award-year-item" href={`/about/awards/${year}`}>
          <span class="award-year-number">
            {year}
          </span>

          <span class="award-year-label">
            {String(year).slice(2)}년 본상 목록 보기
          </span>

          <span class="award-year-arrow">→</span>
        </a>
      {/each}
    </nav>
  </section>
</main>
