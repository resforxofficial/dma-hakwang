<script lang="ts">
  import type { YoutubeVideo, Link } from "#lib/index.ts";
  import { toggleMode, loadVideos } from "#lib/functions.ts";
  import { mainAwards, grandAwards } from "#lib/data.ts";
  import { onMount } from "svelte";

  let isModeActive = $state(false);
  let isSearchActive = $state(false);
  let isSidebarOpen = $state(false);

  const links: Link[] = [
    { href: "/", label: "홈" },
    { href: "/about", label: "전체 보기" },
    { href: "/blog", label: "곡 목록" },
    { href: "/portfolio", label: "직접 해보기" },
    { href: "/contact", label: "독학왕 크레딧" },
  ];

  const footerlinks: Link[] = [
    { href: "/about", label: "사이트 소개" },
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

<div class="body" class:active={isModeActive}>
  <nav>
    <div class="nav-bar">
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <i
        class="bx bx-menu sidebaropen"
        onclick={() => {
          isSidebarOpen = true;
        }}
      ></i>
      <span class="logo navlogo"><a href="/">독학왕 DMA</a></span>

      <div class="menu" class:active={isSidebarOpen}>
        <div class="logo-toggle">
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <span
            class="logo"
            onclick={() => {
              isSidebarOpen = false;
            }}><a href="/">독학왕 DMA</a></span
          >
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <i
            class="bx bx-x sidebarclose"
            onclick={() => {
              isSidebarOpen = false;
            }}
          ></i>
        </div>

        <ul class="nav-links">
          {#each links as link (link.href)}
            <li><a href={link.href}>{link.label}</a></li>
          {/each}
        </ul>
      </div>

      <div class="darklight-searchbox">
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          class="dark-light"
          class:active={isModeActive}
          onclick={() => {
            isModeActive = toggleMode(isModeActive);
          }}
        >
          <i class="bx bx-moon moon"></i>
          <i class="bx bx-sun sun"></i>
        </div>

        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div class="searchbox" class:active={isSearchActive}>
          <div
            class="searchtoggle"
            class:active={isSearchActive}
            onclick={() => {
              isSearchActive = !isSearchActive;
            }}
          >
            <i class="bx bx-x cancel"></i>
            <i class="bx bx-search search"></i>
          </div>

          <div class="search-field">
            <input type="text" placeholder="Search..." />
            <i class="bx bx-search"></i>
          </div>
        </div>
      </div>
    </div>
  </nav>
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
