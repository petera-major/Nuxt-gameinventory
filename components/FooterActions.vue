<script setup lang="ts">
const emit = defineEmits<{ (e:'ready'):void; (e:'cancel'):void }>()
defineProps<{ isReady: boolean; totals: { backpack:number; your:number; their:number } }>()
</script>

<template>
  <div class="mt-8 flex items-center justify-between">
    <div class="text-sm text-white/70">
      Backpack: {{ totals.backpack }} • Your: {{ totals.your }} • Adam Grey: {{ totals.their }}
    </div>

    <div class="flex gap-3">
      <button
        class="rounded-xl2 bg-brand-purple px-6 py-3 font-semibold tracking-wide
               hover:brightness-110 shadow-glow transition"
        @click="emit('ready')">
        READY TO SWAP
      </button>
      <button
        class="rounded-xl2 bg-brand-pink px-6 py-3 font-semibold tracking-wide
               hover:brightness-110 transition"
        @click="emit('cancel')">
        CANCEL
      </button>
    </div>
  </div>
</template>

