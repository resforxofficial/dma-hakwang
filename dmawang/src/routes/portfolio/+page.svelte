<script lang="ts">
  import "#lib/css/megaato.css";
  import "#lib/css/mdq.css";
  const awardYears = [2024, 2025];
</script>

<main class="about-page">
  <section class="award-year-select">
    <header class="award-year-header">
      <span class="award-year-eyebrow">MY DMA AWARDS</span>
      <h1>나만의 시상식 만들기</h1>
      <p>원하는 연도를 선택하고 나만의 수상 결과를 만들어보세요.</p>
    </header>

    <nav class="award-year-list">
      {#each awardYears as year}
        <a class="award-year-item" href={`/portfolio/make/${year}`}>
          <span class="award-year-number">
            {year}
          </span>

          <span class="award-year-label">
            {String(year).slice(2)}년 나만의 시상식 만들기
          </span>

          <span class="award-year-arrow">→</span>
        </a>
      {/each}
    </nav>
  </section>
</main>
