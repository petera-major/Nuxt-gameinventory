import {Container, useInventory} from './useInventory'

export function useDragDrop() {
    const {moveItem} = useInventory()

    const handleDrop = (event: { itemId: string; to: Container; index?: number}) => {
        moveItem(event.itemId, event.to, event.index)
    }

    return {handleDrop}
}