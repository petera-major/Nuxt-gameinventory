<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; count?: number; capacity?: number }>()
</script>

<template>
  <header class="mb-6">
    <h1 class="text-4xl font-extrabold tracking-wide">
      <span class="bg-gradient-to-r from-brand-pink via-brand-fuchsia to-brand-purple bg-clip-text text-transparent">
        {{ title }}
      </span>
    </h1>
    <p v-if="subtitle" class="mt-2 text-white/70 max-w-xl">{{ subtitle }}</p>

    <div v-if="count !== undefined" class="mt-4 inline-flex items-center gap-2 rounded-xl2 border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
      <span class="inline-block h-2 w-2 rounded-full bg-brand-pink shadow-glow" />
      Items: {{ count }}<span v-if="capacity"> / {{ capacity }}</span>
    </div>
  </header>
</template>
