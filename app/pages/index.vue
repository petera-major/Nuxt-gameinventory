<script setup lang="ts">
import { ref, computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import InventoryLayout from '../../components/InventoryLayout.vue'
import PanelHeader from '../../components/PanelHeader.vue'
import FooterActions from '../../components/FooterActions.vue'
import ItemCard from '../../components/ItemCard.vue' 

type Container = 'backpack' | 'your' | 'their'
interface Item {
  id: string
  name: string
  icon?: string
  qty: number
  container: Container
  slotIndex?: number
}

const capacity = { backpack: 24 }
const yourCap = 12
const theirCap = 12


const items = ref<Item[]>([
  { id: 'pistol-1', name: 'Pistol', qty: 1, icon: '/icons/pistol.png', container: 'backpack', slotIndex: 0 },
  { id: 'med-1',    name: 'Med',    qty: 3, icon: '/icons/med.png',    container: 'backpack', slotIndex: 1 }
])

function moveItem(id: string, to: Container, toIndex?: number) {
  const idx = items.value.findIndex(i => i.id === id)
  if (idx === -1) return
  items.value[idx]!.container = to
  if (typeof toIndex === 'number') items.value[idx]!.slotIndex = toIndex
}
const sorted = (list: Item[]) => [...list].sort((a, b) => (a.slotIndex ?? 0) - (b.slotIndex ?? 0))

const backpackItems = computed<Item[]>({
  get: () => sorted(items.value.filter(i => i.container === 'backpack')),
  set: list => list.forEach((it, idx) => moveItem(it.id, 'backpack', idx))
})
const yourItems = computed<Item[]>({
  get: () => sorted(items.value.filter(i => i.container === 'your')),
  set: list => list.forEach((it, idx) => moveItem(it.id, 'your', idx))
})
const theirItems = computed<Item[]>({
  get: () => sorted(items.value.filter(i => i.container === 'their')),
  set: list => list.forEach((it, idx) => moveItem(it.id, 'their', idx))
})

/* empty slots */
const totals = computed(() => ({
  backpack: backpackItems.value.length,
  your: yourItems.value.length,
  their: theirItems.value.length
}))
const backpackEmpty = computed(() => Math.max(capacity.backpack - backpackItems.value.length, 0))
const yourEmpty = computed(() => Math.max(yourCap - yourItems.value.length, 0))
const theirEmpty = computed(() => Math.max(theirCap - theirItems.value.length, 0))

/* if full stops adding of more items */
function onMove(e: any) {
  const to = (e?.to as HTMLElement)?.dataset?.container as Container | undefined
  if (!to) return true
  const count =
    to === 'backpack' ? backpackItems.value.length :
    to === 'your'     ? yourItems.value.length :
                        theirItems.value.length
  const cap =
    to === 'backpack' ? capacity.backpack :
    to === 'your'     ? yourCap :
                        theirCap
  return count + 1 <= cap
}

/* dbl-click “hop” */
function toggleTrade(item: Item) {
  if (item.container === 'backpack')      moveItem(item.id, 'your',  yourItems.value.length)
  else if (item.container === 'your')     moveItem(item.id, 'their', theirItems.value.length)
  else                                     moveItem(item.id, 'your',  yourItems.value.length)
}
</script>

<template>
  <InventoryLayout>
    <div class="mx-auto max-w-7xl p-6 md:p-8 space-y-8">
      <PanelHeader
        title="INVENTORY"
        subtitle="Arrange items, drag between, and trade"
        :count="totals.backpack"
        :capacity="capacity.backpack"
      />

      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <!-- backpack -->
        <section class="md:col-span-2">
          <h2 class="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-white/70">Backpack</h2>

          <div class="rounded-xl border border-white/10 bg-white/[0.05] p-4">
            <VueDraggable
              v-model="backpackItems"
              item-key="id"
              group="inventory"
              :animation="150"
              ghost-class="opacity-60"
              :move="onMove"
              data-container="backpack"
              class="grid grid-cols-6 gap-3"
            >
              <template #item="{ element }">
                <ItemCard :item="element" @toggleTrade!="toggleTrade" />
              </template>
            </VueDraggable>

            <div class="grid grid-cols-6 gap-3 mt-2">
              <div
                v-for="n in backpackEmpty"
                :key="'slot-b-'+n"
                class="h-16 w-16 rounded-lg border border-dashed border-white/15 bg-white/[0.03] hover:border-white/30 transition"
              />
            </div>
          </div>
        </section>

        <aside class="space-y-6 md:min-w-[560px]">
          <!-- subjects -->
          <section class="rounded-xl border border-white/10 bg-white/[0.05] p-4">
            <div class="mb-3 flex items-center justify-between">
              <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">Your Subjects</h3>
              <span class="text-[10px] rounded-md border border-white/10 px-2 py-0.5 text-white/60">
                {{ totals.your }} / {{ yourCap }}
              </span>
            </div>

            <VueDraggable
              v-model="yourItems"
              item-key="id"
              group="inventory"
              :animation="150"
              ghost-class="opacity-60"
              :move="onMove"
              data-container="your"
              class="grid grid-cols-6 grid-rows-2 gap-2"
            >
              <template #item="{ element }">
                <ItemCard :item="element" @toggleTrade!="toggleTrade" />
              </template>
            </VueDraggable>

            <div class="grid grid-cols-6 grid-rows-2 gap-2 mt-2">
              <div
                v-for="n in yourEmpty"
                :key="'slot-y-'+n"
                class="h-16 w-16 rounded-lg border border-dashed border-white/15 bg-white/[0.03] hover:border-white/30 transition"
              />
            </div>
          </section>

          <!-- adam grey -->
          <section class="rounded-xl border border-white/10 bg-white/[0.05] p-4">
            <div class="mb-3 flex items-center justify-between">
              <h3 class="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">Adam Grey</h3>
              <span class="text-[10px] rounded-md border border-white/10 px-2 py-0.5 text-white/60">
                {{ totals.their }} / {{ theirCap }}
              </span>
            </div>

            <VueDraggable
              v-model="theirItems"
              item-key="id"
              group="inventory"
              :animation="150"
              ghost-class="opacity-60"
              :move="onMove"
              data-container="their"
              class="grid grid-cols-6 grid-rows-2 gap-2"
            >
              <template #item="{ element }">
                <ItemCard :item="element" @toggleTrade!="toggleTrade" />
              </template>
            </VueDraggable>

            <div class="grid grid-cols-6 grid-rows-2 gap-2 mt-2">
              <div
                v-for="n in theirEmpty"
                :key="'slot-t-'+n"
                class="h-16 w-16 rounded-lg border border-dashed border-white/15 bg-white/[0.03] hover:border-white/30 transition"
              />
            </div>
          </section>
        </aside>
      </div>

      <FooterActions :isReady="false" :totals="totals" @ready="" @cancel="" />
    </div>
  </InventoryLayout>
</template>