<script setup lang="ts">
import type { Item } from '../composables/useInventory'
defineProps<{
  title: string
  items: Item[]
  capacity?: number   
}>()
</script>

<template>
  <section class="rounded-xl2 border border-white/10 bg-white/5 p-3">
    <div class="mb-3 flex items-center justify-between">
      <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
        {{ title }}
      </h3>
      <span class="text-[10px] rounded-md border border-white/10 px-2 py-0.5 text-white/60">
        {{ items.length }} / {{ capacity ?? items.length }}
      </span>
    </div>

    <div class="grid grid-cols-4 gap-2">
      <!-- items -->
      <ItemCard v-for="it in items" :key="it.id" :item="it" />

      <!-- empty slots -->
      <div
        v-for="n in Math.max((capacity ?? 0) - items.length, 0)"
        :key="'slot-' + n"
        class="h-16 w-16 rounded-xl2 border border-white/10 bg-white/[0.04]"
      />
    </div>
  </section>
</template>
