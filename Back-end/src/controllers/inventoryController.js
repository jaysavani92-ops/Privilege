import { mockDb } from '../data/mockDb.js'

export const getInventoryItems = async (req, res) => {
  try {
    const { lowStockOnly } = req.query
    let items = [...mockDb.inventory]

    if (lowStockOnly === 'true') {
      items = items.filter(i => i.currentStock <= i.minReorder)
    }

    return res.json({ success: true, data: items })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const adjustStock = async (req, res) => {
  try {
    const { id } = req.params
    const { adjustmentQuantity, type, reason } = req.body // type: 'add' or 'consume'

    const item = mockDb.inventory.find(i => i.id === id)
    if (!item) {
      return res.status(404).json({ success: false, message: 'Inventory item not found' })
    }

    const qty = Number(adjustmentQuantity) || 0
    if (type === 'consume') {
      item.currentStock = Math.max(0, item.currentStock - qty)
    } else {
      item.currentStock += qty
    }

    item.status = item.currentStock <= item.minReorder ? 'low_stock' : 'sufficient'

    return res.json({
      success: true,
      message: `Stock adjusted successfully (${type === 'consume' ? '-' : '+'}${qty} ${item.unit})`,
      data: item
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
