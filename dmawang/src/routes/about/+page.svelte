<script lang="ts">
  import "#lib/css/app2.css";
  import { aboutSections } from '#lib/data.ts';
</script>

<svelte:head>
  <title>About | 독학왕 DMA</title>
</svelte:head>

<main class="about-page">
  {#each aboutSections as section (section.id)}
    <section class="about-section">
      <header class="about-section-header">
        <div class="about-section-heading">
          <span class="about-accent"></span>

          <div>
            <h1>{section.title}</h1>

            <div class="about-meta">
              {#each section.meta as meta}
                <span>{meta}</span>
              {/each}
            </div>
          </div>
        </div>

        <span class="about-count">
          {section.entries.length}개 항목 ·
          {section.entries.reduce(
            (sum, entry) => sum + entry.records.length,
            0,
          )}개 기록
        </span>
      </header>

      {#if section.groupLabel}
        <div class="about-group-label">
          <span>{section.groupLabel}</span>
          <span>{section.entries.length}개</span>
          <div></div>
        </div>
      {/if}

      <div class="about-entry-list">
        {#each section.entries as entry}
          <article class="about-entry">
            <div class="about-entry-info">
              {#if entry.thumbnail}
                <img
                  class="about-thumbnail"
                  src={entry.thumbnail}
                  alt={entry.title}
                  loading="lazy"
                />
              {:else}
                <div class="about-thumbnail-placeholder">DMA</div>
              {/if}

              <div class="about-entry-summary">
                <h2>{entry.title}</h2>
                <p>{entry.subtitle}</p>

                {#if entry.externalUrl}
                  <a
                    href={entry.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="about-external-link"
                  >
                    <span></span>
                    {entry.externalLabel}
                  </a>
                {/if}
              </div>
            </div>

            <div class="about-record-list">
              {#each entry.records as record}
                <div class={`about-record about-record--${record.tone}`}>
                  <strong class="about-record-type">
                    {record.type}
                  </strong>

                  <p>{record.text}</p>

                  {#if record.actionUrl}
                    <a
                      class="about-record-action"
                      href={record.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {record.actionLabel ?? "보기"}
                    </a>
                  {/if}
                </div>
              {/each}
            </div>
          </article>
        {/each}
      </div>
    </section>
  {/each}
</main>
