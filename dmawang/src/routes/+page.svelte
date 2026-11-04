<script lang="ts">
  const n = 1;

  import { onMount } from "svelte";
  let isModeActive = $state(false);
  let isSearchActive = $state(false);
  let isSidebarOpen = $state(false);
  interface Link {
    href: string;
    label: string;
  }

  const links: Link[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
  ];

  onMount(() => {
    isModeActive = document.documentElement.classList.contains("dark");
  });

  function toggleMode() {
    isModeActive = !isModeActive;
    localStorage.setItem("theme", isModeActive ? "dark" : "light");

    document.documentElement.classList.toggle("dark", isModeActive);
  }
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
      <span class="logo navlogo"><a href="/">CodingLab</a></span>

      <div class="menu" class:active={isSidebarOpen}>
        <div class="logo-toggle">
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <span
            class="logo"
            onclick={() => {
              isSidebarOpen = false;
            }}><a href="/">CodingLab</a></span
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
          onclick={toggleMode}
        >
          <i class="bx bx-moon moon"></i>
          <i class="bx bx-sun sun"></i>
        </div>

        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          class="searchbox"
          class:active={isSearchActive}
          onclick={() => {
            isSearchActive = !isSearchActive;
          }}
        >
          <div class="searchtoggle" class:active={isSearchActive}>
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
</div>
