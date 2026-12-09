<script lang="ts">
  import YearAwardBuilder from "#lib/components/yearbuilder.svelte";
  import { twofourSection } from "#lib/dtwo.ts";
  import { grandTwoFour } from "#lib/dthree.ts";
  import pret from "#lib/songs/pret.json";
</script>

<YearAwardBuilder
  year="2024"
  mainSections={grandTwoFour}
  grandSections={twofourSection}
  songs={pret.songs}
/>
