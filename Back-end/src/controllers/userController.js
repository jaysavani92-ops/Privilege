import { getSupabaseAdmin } from '../config/supabase.js'
import { mockDb } from '../data/mockDb.js'

export const ROLES = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    description: 'Full ERP access, system engine console, database & configuration control',
    defaultPermissions: {
      can_take_orders: true,
      can_void_kot: true,
      can_apply_discounts: true,
      can_settle_bills: true,
      can_book_banquets: true,
      can_access_inventory: true,
      can_view_accounts: true,
      can_access_kds: true,
      is_admin: true
    }
  },
  {
    id: 'banquet_manager',
    name: 'Banquet & Event Manager',
    description: 'Manages 1,200-Pax Grand Banquet Hall, event calendar, BFP & catering packages',
    defaultPermissions: {
      can_take_orders: false,
      can_void_kot: false,
      can_apply_discounts: true,
      can_settle_bills: true,
      can_book_banquets: true,
      can_access_inventory: false,
      can_view_accounts: true,
      can_access_kds: false
    }
  },
  {
    id: 'lawn_coordinator',
    name: 'Party Plot Lawn Coordinator',
    description: 'Manages 45,000 Sq.Ft Lawn, mandap setups, outdoor events & sound curfew',
    defaultPermissions: {
      can_take_orders: false,
      can_void_kot: false,
      can_apply_discounts: true,
      can_settle_bills: false,
      can_book_banquets: true,
      can_access_inventory: false,
      can_view_accounts: false,
      can_access_kds: false
    }
  },
  {
    id: 'restaurant_captain',
    name: 'Restaurant Captain / Steward',
    description: 'Tablet-based food ordering at tables, KOT firing, guest waiting queue & seat transfers',
    defaultPermissions: {
      can_take_orders: true,
      can_void_kot: false,
      can_apply_discounts: false,
      can_settle_bills: false,
      can_book_banquets: false,
      can_access_inventory: false,
      can_view_accounts: false,
      can_access_kds: false
    }
  },
  {
    id: 'cashier',
    name: 'Cashier & Billing Counter',
    description: 'Table bill settlements, GST tax invoices, split payments & cash drawer reconciliation',
    defaultPermissions: {
      can_take_orders: true,
      can_void_kot: true,
      can_apply_discounts: true,
      can_settle_bills: true,
      can_book_banquets: false,
      can_access_inventory: false,
      can_view_accounts: true,
      can_access_kds: false
    }
  },
  {
    id: 'executive_chef',
    name: 'Executive Chef & Kitchen Lead',
    description: 'Live Kitchen Display System (KDS), recipe BOM, kitchen waste audit & raw prep',
    defaultPermissions: {
      can_take_orders: false,
      can_void_kot: false,
      can_apply_discounts: false,
      can_settle_bills: false,
      can_book_banquets: false,
      can_access_inventory: true,
      can_view_accounts: false,
      can_access_kds: true
    }
  },
  {
    id: 'store_manager',
    name: 'Store & Inventory Manager',
    description: 'Raw material stock management, vendor purchase orders, inward audits & reorder alerts',
    defaultPermissions: {
      can_take_orders: false,
      can_void_kot: false,
      can_apply_discounts: false,
      can_settle_bills: false,
      can_book_banquets: false,
      can_access_inventory: true,
      can_view_accounts: false,
      can_access_kds: false
    }
  },
  {
    id: 'accountant',
    name: 'Accountant & Finance Lead',
    description: 'Cash ledgers, daybook reconciliation, vendor vouchers & tax records',
    defaultPermissions: {
      can_take_orders: false,
      can_void_kot: false,
      can_apply_discounts: true,
      can_settle_bills: true,
      can_book_banquets: false,
      can_access_inventory: false,
      can_view_accounts: true,
      can_access_kds: false
    }
  },
  {
    id: 'maintenance_lead',
    name: 'Campus Maintenance & Asset Lead',
    description: 'HVAC chillers, DG generator sets, lawn lighting & equipment tickets',
    defaultPermissions: {
      can_take_orders: false,
      can_void_kot: false,
      can_apply_discounts: false,
      can_settle_bills: false,
      can_book_banquets: false,
      can_access_inventory: false,
      can_view_accounts: false,
      can_access_kds: false
    }
  }
]

// GET /api/users
export const getUsers = async (req, res) => {
  try {
    const sb = getSupabaseAdmin()
    if (sb) {
      const { data, error } = await sb
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && data && data.length > 0) {
        const formatted = data.map(p => ({
          id: p.id,
          name: p.full_name,
          email: p.email,
          phone: p.phone || '',
          role: p.role,
          status: p.is_active ? 'active' : 'inactive',
          pinCode: p.permissions?.pin_code || '',
          assignedSection: p.permissions?.assigned_section || 'All Sections',
          permissions: p.permissions || {},
          createdAt: p.created_at
        }))
        return res.json({ success: true, source: 'supabase', data: formatted })
      }
    }
  } catch (err) {
    console.warn('⚠️ Supabase error in getUsers, falling back to mockDb:', err.message)
  }

  // Fallback to in-memory store
  return res.json({ success: true, source: 'mockDb', data: mockDb.users })
}

// GET /api/users/roles
export const getRoles = (req, res) => {
  return res.json({ success: true, data: ROLES })
}

// GET /api/users/:id
export const getUserById = async (req, res) => {
  const { id } = req.params
  try {
    const sb = getSupabaseAdmin()
    if (sb) {
      const { data, error } = await sb
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single()

      if (!error && data) {
        return res.json({
          success: true,
          data: {
            id: data.id,
            name: data.full_name,
            email: data.email,
            phone: data.phone || '',
            role: data.role,
            status: data.is_active ? 'active' : 'inactive',
            pinCode: data.permissions?.pin_code || '',
            assignedSection: data.permissions?.assigned_section || 'All Sections',
            permissions: data.permissions || {}
          }
        })
      }
    }
  } catch (err) {
    console.warn('⚠️ Supabase error in getUserById:', err.message)
  }

  const user = mockDb.users.find(u => u.id === id)
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  return res.json({ success: true, data: user })
}

// POST /api/users
export const createUser = async (req, res) => {
  const { name, email, phone, role, pinCode, assignedSection, permissions, status } = req.body

  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Staff name and email are required' })
  }

  const roleObj = ROLES.find(r => r.id === role)
  const mergedPermissions = {
    ...(roleObj?.defaultPermissions || {}),
    ...(permissions || {}),
    pin_code: pinCode || '1234',
    assigned_section: assignedSection || 'All Sections'
  }

  const newProfile = {
    full_name: name,
    email,
    phone: phone || '',
    role: role || 'restaurant_captain',
    is_active: status !== 'inactive',
    permissions: mergedPermissions
  }

  try {
    const sb = getSupabaseAdmin()
    if (sb) {
      const { data, error } = await sb
        .from('profiles')
        .insert([newProfile])
        .select()
        .single()

      if (!error && data) {
        const createdUser = {
          id: data.id,
          name: data.full_name,
          email: data.email,
          phone: data.phone,
          role: data.role,
          status: data.is_active ? 'active' : 'inactive',
          pinCode: data.permissions?.pin_code,
          assignedSection: data.permissions?.assigned_section,
          permissions: data.permissions
        }
        mockDb.users.unshift(createdUser)
        return res.status(201).json({ success: true, source: 'supabase', data: createdUser })
      } else if (error) {
        console.error('Supabase profile insert error:', error)
      }
    }
  } catch (err) {
    console.warn('⚠️ Supabase insert failed, falling back:', err.message)
  }

  // Fallback to mockDb
  const mockUser = {
    id: `usr-${Date.now()}`,
    name,
    email,
    phone: phone || '',
    role: role || 'restaurant_captain',
    status: status || 'active',
    pinCode: pinCode || '1234',
    assignedSection: assignedSection || 'All Sections',
    permissions: mergedPermissions
  }
  mockDb.users.unshift(mockUser)
  return res.status(201).json({ success: true, source: 'mockDb', data: mockUser })
}

// PUT /api/users/:id
export const updateUser = async (req, res) => {
  const { id } = req.params
  const { name, email, phone, role, pinCode, assignedSection, permissions, status } = req.body

  try {
    const sb = getSupabaseAdmin()
    if (sb) {
      const updatePayload = {}
      if (name) updatePayload.full_name = name
      if (email) updatePayload.email = email
      if (phone !== undefined) updatePayload.phone = phone
      if (role) updatePayload.role = role
      if (status !== undefined) updatePayload.is_active = status === 'active'

      // Fetch existing permissions to merge
      const { data: existing } = await sb.from('profiles').select('permissions').eq('id', id).single()
      const mergedPerms = {
        ...(existing?.permissions || {}),
        ...(permissions || {})
      }
      if (pinCode) mergedPerms.pin_code = pinCode
      if (assignedSection) mergedPerms.assigned_section = assignedSection
      updatePayload.permissions = mergedPerms
      updatePayload.updated_at = new Date().toISOString()

      const { data, error } = await sb
        .from('profiles')
        .update(updatePayload)
        .eq('id', id)
        .select()
        .single()

      if (!error && data) {
        const updated = {
          id: data.id,
          name: data.full_name,
          email: data.email,
          phone: data.phone,
          role: data.role,
          status: data.is_active ? 'active' : 'inactive',
          pinCode: data.permissions?.pin_code,
          assignedSection: data.permissions?.assigned_section,
          permissions: data.permissions
        }
        return res.json({ success: true, source: 'supabase', data: updated })
      }
    }
  } catch (err) {
    console.warn('⚠️ Supabase update failed:', err.message)
  }

  const uIndex = mockDb.users.findIndex(u => u.id === id)
  if (uIndex === -1) return res.status(404).json({ success: false, message: 'User not found' })

  mockDb.users[uIndex] = {
    ...mockDb.users[uIndex],
    ...(name && { name }),
    ...(email && { email }),
    ...(phone !== undefined && { phone }),
    ...(role && { role }),
    ...(status && { status }),
    ...(pinCode && { pinCode }),
    ...(assignedSection && { assignedSection }),
    permissions: {
      ...(mockDb.users[uIndex].permissions || {}),
      ...(permissions || {}),
      ...(pinCode && { pin_code: pinCode }),
      ...(assignedSection && { assigned_section: assignedSection })
    }
  }

  return res.json({ success: true, source: 'mockDb', data: mockDb.users[uIndex] })
}

// DELETE /api/users/:id
export const deleteUser = async (req, res) => {
  const { id } = req.params

  try {
    const sb = getSupabaseAdmin()
    if (sb) {
      // Soft-delete: mark is_active = false
      const { data, error } = await sb
        .from('profiles')
        .update({ is_active: false, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()

      if (!error && data) {
        return res.json({ success: true, message: 'User deactivated successfully in database' })
      }
    }
  } catch (err) {
    console.warn('⚠️ Supabase deactivate failed:', err.message)
  }

  const user = mockDb.users.find(u => u.id === id)
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  user.status = 'inactive'
  return res.json({ success: true, message: 'User deactivated successfully' })
}

// POST /api/users/verify-pin (Tablet POS Quick-Login for Captains)
export const verifyPin = async (req, res) => {
  const { pinCode } = req.body

  if (!pinCode) {
    return res.status(400).json({ success: false, message: 'PIN code is required' })
  }

  try {
    const sb = getSupabaseAdmin()
    if (sb) {
      const { data, error } = await sb
        .from('profiles')
        .select('*')
        .eq('is_active', true)

      if (!error && data) {
        const matched = data.find(p => p.permissions?.pin_code === pinCode)
        if (matched) {
          return res.json({
            success: true,
            user: {
              id: matched.id,
              name: matched.full_name,
              role: matched.role,
              assignedSection: matched.permissions?.assigned_section || 'All Sections',
              permissions: matched.permissions || {}
            }
          })
        }
      }
    }
  } catch (err) {
    console.warn('⚠️ Supabase verifyPin error:', err.message)
  }

  // Fallback to mockDb
  const match = mockDb.users.find(u => {
    return (u.pinCode === pinCode || u.permissions?.pin_code === pinCode) && u.status === 'active'
  })

  if (match) {
    return res.json({
      success: true,
      user: {
        id: match.id,
        name: match.name,
        role: match.role,
        assignedSection: match.assignedSection || match.permissions?.assigned_section || 'All Sections',
        permissions: match.permissions || {}
      }
    })
  }

  return res.status(401).json({ success: false, message: 'Invalid 4-digit PIN code or user inactive' })
}
