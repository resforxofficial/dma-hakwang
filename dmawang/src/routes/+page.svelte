<script lang="ts">
  import type { YoutubeVideo, Link } from "#lib/index.ts";
  import { loadVideos } from "#lib/functions.ts";
  import { mainAwards, grandAwards } from "#lib/data.ts";
  import { onMount } from "svelte";

  let isModeActive = $state(false);

  const footerlinks: Link[] = [
    { href: "/abouts", label: "사이트 소개" },
    { href: "/privacy", label: "개인정보처리방침" },
    { href: "/terms", label: "이용약관" },
    {
      href: "https://www.youtube.com/@dok_2",
      label: "Youtube",
      external: true,
    },
  ];

  let youtubeVideos = $state<YoutubeVideo[]>([]);
  let liveVideos = $state<YoutubeVideo[]>([]);
  let isVideoLoading = $state(true);
  let videoError = $state("");

  const latestYoutube = $derived(youtubeVideos[0] ?? null);
  const latestLive = $derived(liveVideos[0] ?? null);

  onMount(() => {
    isModeActive = document.documentElement.classList.contains("dark");

    void loadVideos()
      .then((data) => {
        youtubeVideos = data.youtube;
        liveVideos = data.live;
      })
      .catch((error: unknown) => {
        videoError =
          error instanceof Error
            ? error.message
            : "알 수 없는 오류가 발생했어요.";
      })
      .finally(() => {
        isVideoLoading = false;
      });
  });
</script>

<svelte:head>
  <link rel="stylesheet" href="/app.css">
</svelte:head>

<div class="body" class:active={isModeActive}>
  <section class="hero">
    <img src="/imgs/kkk.jpeg" alt="main banner" />
  </section>

  <section class="media-section">
    <div class="media-block">
      <div class="block-header">
        <h2>최신 DMA 편집본</h2>
        <a
          href="https://youtu.be/-wc_zL4zPsk?si=j1TgaJuSkhNi9Tok"
          class="more-link"
          target="_blank"
        >
          더보기 <span>→</span>
        </a>
      </div>

      {#if isVideoLoading}
        <p>영상을 불러오는 중...</p>
      {:else if videoError}
        <p>{videoError}</p>
      {:else if latestYoutube}
        <article class="video-item">
          <h3>{latestYoutube.snippet.title}</h3>

          <div class="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${latestYoutube.id}`}
              title={latestYoutube.snippet.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>
        </article>
      {:else}
        <p>등록된 영상이 없습니다.</p>
      {/if}
    </div>

    <div class="media-block">
      <div class="block-header">
        <h2>최신 DMA 풀버전 라이브</h2>
        <a
          href="https://www.youtube.com/live/yh00JpS1NvU?si=tysxbX6cMtef0GmQ"
          class="more-link"
          target="_blank"
        >
          더보기 <span>→</span>
        </a>
      </div>

      {#if isVideoLoading}
        <p>영상을 불러오는 중...</p>
      {:else if videoError}
        <p>{videoError}</p>
      {:else if latestLive}
        <article class="video-item">
          <h3>{latestLive.snippet.title}</h3>

          <div class="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${latestLive.id}`}
              title={latestLive.snippet.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>
        </article>
      {:else}
        <p>등록된 라이브 영상이 없습니다.</p>
      {/if}
    </div>
  </section>
  <section class="media-section award-section">
    <div class="media-block">
      <div class="block-header">
        <h2>최신 본상 시상 부문</h2>
        <a href="/about" class="more-link">
          더보기 <span>→</span>
        </a>
      </div>

      <table class="award-table">
        <thead>
          <tr>
            <th>번호</th>
            <th>시상 부문</th>
            <th>수상</th>
          </tr>
        </thead>

        <tbody>
          {#each mainAwards as award, i}
            <tr>
              <td>{i + 1}</td>
              <td>{award.category}</td>
              <td>{award.winner}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <div class="media-block">
      <div class="block-header">
        <h2>최신 대상 시상 부문</h2>
        <a href="/about" class="more-link">
          더보기 <span>→</span>
        </a>
      </div>

      <table class="award-table">
        <thead>
          <tr>
            <th>번호</th>
            <th>시상 부문</th>
            <th>수상</th>
          </tr>
        </thead>

        <tbody>
          {#each grandAwards as award, i}
            <tr>
              <td>{i + 1}</td>
              <td>{award.category}</td>
              <td>{award.winner}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-info">
          <h2>독학왕 DMA</h2>
          <p>독학왕 DMA의 영상과 시상 정보를 모아보는 공간입니다.</p>
        </div>

        <nav class="footer-links" aria-label="푸터 메뉴">
          {#each footerlinks as link (link.href)}
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
            >
              {link.label}
            </a>
          {/each}
        </nav>
      </div>

      <div class="footer-bottom">
        <p>
          © {new Date().getFullYear()} 독학왕 DMA. All rights reserved.
        </p>
        <a href="#top">Back to Top ↑</a>
      </div>
    </div>
  </footer>
</div>
