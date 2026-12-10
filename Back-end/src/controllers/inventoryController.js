import { mockDb } from '../data/mockDb.js'
import { getSupabaseAdmin, isSupabaseConfigured } from '../config/supabase.js'

export const getInventoryItems = async (req, res) => {
  try {
    const { lowStockOnly } = req.query
    let items = [...mockDb.inventory]

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin()
      const { data, error } = await supabase
        .from('inventory_items')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && Array.isArray(data) && data.length > 0) {
        items = data.map(row => ({
          id: row.id,
          itemName: row.item_name,
          category: row.category,
          unit: row.unit,
          currentStock: Number(row.current_stock) || 0,
          minReorder: Number(row.min_reorder_level) || 10,
          unitPrice: Number(row.unit_price) || 0,
          supplier: row.supplier_name || '',
          status: Number(row.current_stock) <= Number(row.min_reorder_level) ? 'low_stock' : 'sufficient'
        }))
      }
    }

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
    const { adjustmentQuantity, type } = req.body // type: 'add' or 'consume'
    const qty = Number(adjustmentQuantity) || 0

    let item = mockDb.inventory.find(i => i.id === id)

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin()
      const { data: row } = await supabase
        .from('inventory_items')
        .select('*')
        .eq('id', id)
        .maybeSingle()

      if (row) {
        const current = Number(row.current_stock) || 0
        const nextStock = type === 'consume' ? Math.max(0, current - qty) : current + qty
        const { data: updated } = await supabase
          .from('inventory_items')
          .update({ current_stock: nextStock })
          .eq('id', id)
          .select()
          .single()

        if (updated) {
          const mapped = {
            id: updated.id,
            itemName: updated.item_name,
            category: updated.category,
            unit: updated.unit,
            currentStock: Number(updated.current_stock) || 0,
            minReorder: Number(updated.min_reorder_level) || 10,
            unitPrice: Number(updated.unit_price) || 0,
            supplier: updated.supplier_name || '',
            status: Number(updated.current_stock) <= Number(updated.min_reorder_level) ? 'low_stock' : 'sufficient'
          }
          if (item) Object.assign(item, mapped)
          return res.json({
            success: true,
            message: `Stock adjusted in Supabase (${type === 'consume' ? '-' : '+'}${qty} ${mapped.unit})`,
            data: mapped
          })
        }
      }
    }

    if (!item) {
      return res.status(404).json({ success: false, message: 'Inventory item not found' })
    }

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
