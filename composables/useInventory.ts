import {ref, computed} from 'vue'
export type Container ='backpack' | 'your' | 'their'

export interface Item {
    id: string
    name:string
    icon?: string
    qty: number
    container: Container
    slotIndex?: number
}

const _items = ref<Item[]>([
    { id: 'pistol-1', name: 'Pistol', qty: 1, container: 'backpack', slotIndex: 0, icon: '/icons/pistol.png'},
    { id: 'med-1', name: 'Med',   qty: 3, container: 'backpack', slotIndex: 1, icon: '/icons/med.png' }
  ])
  
  const capacity = ref<{ backpack: number; your: number; their: number }>({
    backpack: 24,
    your: 12,
    their: 12
  })
  
  const isReady = ref(false)
  
  const totals = computed(() => ({
    backpack: _items.value.filter(i => i.container === 'backpack').length,
    your: _items.value.filter(i => i.container === 'your').length,
    their: _items.value.filter(i => i.container === 'their').length
  }))
  
  // actions
  function moveItem(itemId: string, to: Container, toIndex?: number) {
    const idx = _items.value.findIndex(i => i.id === itemId)
    if (idx === -1) return
    _items.value[idx]!.container = to
    if (typeof toIndex === 'number') _items.value[idx]!.slotIndex = toIndex
  }
  
  function swapReady() {
    isReady.value = true
  }
  
  function cancelSwap() {
    isReady.value = false
  }
  
  // api 
  export function useInventory() {
    return {
      items: _items,
      capacity,
      totals,
      isReady,
      moveItem,
      swapReady,
      cancelSwap
    }
  }