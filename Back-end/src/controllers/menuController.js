import { mockDb } from '../data/mockDb.js'
import { getSupabase, isSupabaseConfigured } from '../config/supabase.js'

export const getMenuItems = async (req, res) => {
  try {
    const { category, dietary } = req.query
    let items = [...mockDb.menuItems]

    if (category) {
      items = items.filter(i => i.category.toLowerCase().includes(category.toLowerCase()))
    }
    if (dietary === 'jain') {
      items = items.filter(i => i.isJain === true)
    }

    return res.json({ success: true, data: items })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const toggleItemAvailability = async (req, res) => {
  try {
    const { id } = req.params
    const item = mockDb.menuItems.find(i => i.id === id)
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' })
    }

    item.isAvailable = !item.isAvailable
    return res.json({ success: true, message: `Status updated`, data: item })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createMenuItem = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      weight,
      prepTime,
      kitchenStation,
      dietary,
      isJain,
      isSwaminarayan,
      description,
      imageUrl
    } = req.body
    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'Name, category, and price are required' })
    }

    const newItem = {
      id: `menu-${Date.now()}`,
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      weight: weight?.trim() || '',
      prepTime: Number(prepTime) || 15,
      kitchenStation: kitchenStation || 'Main Curry',
      dietary: dietary || 'veg',
      isJain: Boolean(isJain),
      isSwaminarayan: Boolean(isSwaminarayan),
      description: description || '',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      isAvailable: true
    }

    mockDb.menuItems.push(newItem)
    return res.status(201).json({ success: true, data: newItem })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
