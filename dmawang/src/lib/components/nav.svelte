<script lang="ts">
  let isModeActive = $state(false);
  import { type Link } from "#lib/index.ts";
  import { toggleMode } from "#lib/functions.ts";
  import "#lib/css/app.css";

  let isSearchActive = $state(false);
  let isSidebarOpen = $state(false);

  const links: Link[] = [
    { href: "/", label: "홈" },
    { href: "/about", label: "본상 목록" },
    { href: "/blog", label: "대상 목록" },
    { href: "/portfolio", label: "직접 해보기" },
    { href: "/contact", label: "렁만픽 목록" },
  ];
</script>

<nav class="site-nav">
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
        <!-- svelte-ignore a11y_missing_attribute -->
        <span
          class="logo"
          style="cursor: pointer;"
          onclick={() => {
            isSidebarOpen = false;
          }}><a>독학왕 DMA</a></span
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
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
          <li
            onclick={() => {
              isSidebarOpen = false;
            }}
          >
            <a href={link.href}>{link.label}</a>
          </li>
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
