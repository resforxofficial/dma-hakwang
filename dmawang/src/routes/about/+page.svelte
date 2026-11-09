<script lang="ts">
  import "#lib/css/app2.css";
  import { aboutGroups } from "#lib/data.ts";
</script>

<main class="about-page">
  {#each aboutGroups as group (group.id)}
    <section class="about-block">
      {#each group.items as item (item.id)}
        <article class="about-item">
          <div class="about-thumbnail"></div>

          <p class="about-description">
            {item.description}
          </p>

          <h2 class="about-name">
            {item.name}
          </h2>
        </article>
      {/each}
    </section>
  {/each}
</main>
