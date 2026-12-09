<script lang="ts">
  import result from "#lib/songs/lungman.json";
  import "#lib/css/longmanpick.css";

  const maxVotes = Math.max(...result.graph.map((song) => song.votes), 1);

  function getBarWidth(votes: number) {
    return `${(votes / maxVotes) * 100}%`;
  }
</script>

<svelte:head>
  <title>렁만픽 2025 | DMA 아카이브</title>
</svelte:head>

<main class="longmanpick-page">
  <!-- 헤더 -->

  <header class="lp-header">
    <span>LONGMAN PICK 2025</span>
    <h1>렁만픽 투표 결과</h1>
    <p>총 투표수 {result.totalVotes.toLocaleString("ko-KR")}표</p>
  </header>

  <!-- 그래프 -->

  <section class="lp-section">
    <div class="lp-section-header">
      <div>
        <span>01 / CHART</span>
        <h2>곡별 투표 결과</h2>
      </div>

      <span class="lp-total">
        {result.graph.length} Songs
      </span>
    </div>

    <div class="lp-chart">
      <div class="lp-chart-axis">
        <span>순위</span>
        <span>곡 정보 및 득표수</span>
      </div>

      {#each result.graph as song (song.id)}
        <article class="lp-chart-row">
          <span class="lp-rank">
            {song.rank}
          </span>

          <div class="lp-chart-content">
            <div class="lp-song-info">
              <strong>{song.title}</strong>
              <span>{song.artist}</span>
            </div>

            <div class="lp-bar-track">
              <div
                class="lp-bar"
                style={`width: ${getBarWidth(song.votes)}`}
              ></div>
            </div>
          </div>

          <strong class="lp-votes">
            {song.votes.toLocaleString("ko-KR")}
          </strong>
        </article>
      {/each}
    </div>
  </section>

  <!-- 통계 -->

  <section class="lp-section">
    <div class="lp-section-header">
      <div>
        <span>02 / STATISTICS</span>
        <h2>투표 통계</h2>
      </div>

      <span class="lp-total">
        {result.statistics.length} Categories
      </span>
    </div>

    <div class="lp-stat-grid">
      {#each result.statistics as category (category.id)}
        <article class="lp-stat-card">
          <header>
            <span>{category.title}</span>
            <small>{category.englishTitle}</small>
          </header>

          <div class="lp-stat-list">
            {#each category.items as item}
              <div class="lp-stat-item">
                {#if item.thumbnail}
                  <img src={item.thumbnail} alt={item.title} />
                {:else}
                  <div class="lp-stat-placeholder">♪</div>
                {/if}

                <div class="lp-stat-info">
                  <span>{item.rank}위</span>
                  <strong>{item.title}</strong>
                  <small>{item.artist}</small>
                </div>

                <strong class="lp-stat-votes">
                  {item.votes}표
                </strong>
              </div>
            {/each}
          </div>
        </article>
      {/each}
    </div>
  </section>
</main>
