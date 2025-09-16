<script setup lang="ts">
import type { Item } from '../composables/useInventory'
defineProps<{ items: Item[]; capacity?: number }>()
</script>

<template>
  <div class="rounded-xl2 border border-white/10 bg-white/5 p-3">
    <div class="grid grid-cols-8 gap-2">
      <ItemCard v-for="it in items" :key="it.id" :item="it" />
      <div
        v-for="n in Math.max((capacity ?? 0) - items.length, 0)"
        :key="'slot-'+n"
        class="h-16 w-16 rounded-xl2 border border-white/10 bg-white/[0.04] backdrop-blur-[1px]"
      />
    </div>
  </div>
</template>

