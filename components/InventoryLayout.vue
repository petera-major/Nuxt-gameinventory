<template>
    <div class="min-h-screen text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-[#1a1224] via-[#111523] to-[#0b0f16]" />
      <div class="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-brand-pink/20 blur-3xl" />
      <div class="absolute top-24 right-0 h-[360px] w-[360px] rounded-full bg-brand-fuchsia/20 blur-3xl" />
  
      <div class="relative mx-auto max-w-6xl p-6">
        <slot />
      </div>
    </div>
  </template>
  