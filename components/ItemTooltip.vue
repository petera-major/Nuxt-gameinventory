<script setup lang="ts">
import type { Item } from '../composables/useInventory'

defineProps<{ item: Item }>()
</script>

<template>
  <div
    class="absolute z-50 rounded-md bg-black/85 px-3 py-2 text-xs shadow-lg"
    style="min-width: 140px"
  >
    <!-- item name -->
    <p class="font-bold text-pink-400">{{ item.name }}</p>

    <!-- quantity -->
    <p v-if="item.qty > 1" class="text-white/80 mt-0.5">
      Qty: {{ item.qty }}
    </p>

  </div>
</template>