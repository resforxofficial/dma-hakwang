<script lang="ts">
  import "#lib/css/megaato.css";
  import "#lib/css/mdq.css";

  const categories = [
    {
      id: "song",
      title: "올해의 노래",
      englishTitle: "Song of the Year",
    },
    {
      id: "album",
      title: "올해의 앨범",
      englishTitle: "Album of the Year",
    },
    {
      id: "musvid",
      title: "올해의 뮤직비디오",
      englishTitle: "MV of the Year",
    },
    {
      id: "iconic",
      title: "올해의 신인",
      englishTitle: "Iconic of the Year",
    },
  ];
</script>

<main class="about-page">
  <section class="award-year-select">
    <header class="award-year-header">
      <span class="award-year-eyebrow">LUNGMAN PICK 2025</span>
      <h1>렁만픽 부문 선택</h1>
      <p>확인하고 싶은 수상 부문을 선택하세요.</p>
    </header>

    <nav class="award-year-list">
      {#each categories as category, index}
        <a class="award-year-item" href={`/contact/swi/2025/${category.id}`}>
          <span class="award-year-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span class="award-year-label">
            {category.title}
          </span>

          <span class="award-year-arrow">→</span>
        </a>
      {/each}
    </nav>
  </section>
</main>
