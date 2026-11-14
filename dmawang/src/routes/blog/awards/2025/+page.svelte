<script lang="ts">
  import "#lib/css/app2.css";
  import { grandsSections } from "#lib/data.ts";

  let expandedCandidates = $state<Record<string, boolean>>({});
</script>

<main class="about-page">
  {#each grandsSections as section (section.id)}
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
        {#each section.entries as entry, entryIndex}
          {@const entryKey = `${section.id}-${entryIndex}`}
          {@const isOpen = expandedCandidates[entryKey] ?? false}

          <article
            class="about-entry"
            class:about-entry--accordion={!!entry.candidates?.length}
          >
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
            {#if entry.candidates?.length}
              <button
                type="button"
                class="about-candidate-toggle"
                class:open={isOpen}
                aria-label={`${entry.title} 후보 목록 ${isOpen ? "접기" : "펼치기"}`}
                aria-expanded={isOpen}
                aria-controls={`candidate-panel-${entryKey}`}
                onclick={() => {
                  expandedCandidates[entryKey] = !isOpen;
                }}
              >
                <span aria-hidden="true">▼</span>
              </button>

              <div
                id={`candidate-panel-${entryKey}`}
                class="about-candidate-panel"
                class:open={isOpen}
              >
                <div class="about-candidate-heading">
                  <strong>대상 후보</strong>
                  <span>{entry.candidates.length}개 후보</span>
                </div>

                <div class="about-candidate-list">
                  {#each entry.candidates as candidate}
                    <div class="about-candidate-item">
                      {#if candidate.thumbnail}
                        <img
                          src={candidate.thumbnail}
                          alt={candidate.title}
                          class="about-candidate-thumbnail"
                          loading="lazy"
                        />
                      {/if}

                      <div class="about-candidate-info">
                        <h3>{candidate.title}</h3>
                        <p>{candidate.description}</p>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
            {/if}
          </article>
        {/each}
      </div>
    </section>
  {/each}
</main>
