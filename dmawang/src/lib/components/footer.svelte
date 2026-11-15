<script lang="ts">
    import { type Link } from '#lib/index.ts';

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

  import "#lib/css/app.css";
</script>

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
