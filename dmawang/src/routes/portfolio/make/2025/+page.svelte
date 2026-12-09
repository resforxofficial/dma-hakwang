<script lang="ts">
  import YearAwardBuilder from "#lib/components/yearbuilder.svelte";
  import { aboutSections, grandsSections } from "#lib/data.ts";
  import pret from "#lib/songs/pret.json";
</script>

<YearAwardBuilder
  year="2025"
  mainSections={aboutSections}
  grandSections={grandsSections}
  songs={pret.songs}
/>
