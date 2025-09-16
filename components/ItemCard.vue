<script setup lang="ts">
export interface Item {
  id: string
  name: string
  icon?: string
  qty: number
  container: 'backpack' | 'your' | 'their'
  slotIndex?: number
}

defineProps<{ item: Item }>()
defineEmits<{ (e: 'toggleTrade'): void }>()
</script>

<template>
  <div
    class="relative h-16 w-16 grid place-items-center rounded-xl2 border border-white/10 bg-white/[0.06] overflow-hidden"
    @dblclick="$emit('toggleTrade')" 
  >
    <img
      v-if="item.icon"
      :src="item.icon"
      :alt="item.name"
      class="max-h-full max-w-full object-contain"
    />

    <span v-else class="text-[10px] text-white/70">
      {{ item.name }}
    </span>

    <!-- qty  -->
    <span
      v-if="item.qty > 1"
      class="absolute bottom-1 right-1 rounded-md bg-black/75 px-1.5 py-[1px] 
             text-[10px] font-semibold text-white leading-none"
    >
      ×{{ item.qty }}
    </span>
  </div>
</template>