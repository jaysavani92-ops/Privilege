import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import apiClient from '../api/client'

export const DEMO_USERS = [
  {
    id: 'usr-1',
    username: 'admin',
    name: 'Devendra Patel',
    role: 'Super Admin',
    roleId: 'super_admin',
    pin: '1234',
    initials: 'DP',
    section: 'All Campus Zones'
  },
  {
    id: 'usr-2',
    username: 'banquet',
    name: 'Rajesh Shah',
    role: 'Banquet & Event Manager',
    roleId: 'banquet_manager',
    pin: '2222',
    initials: 'RS',
    section: 'Grand Crystal Ballroom'
  },
  {
    id: 'usr-4',
    username: 'captain',
    name: 'Ramesh Patel',
    role: 'Restaurant Captain',
    roleId: 'restaurant_captain',
    pin: '3333',
    initials: 'RP',
    section: 'Fine-Dine Restaurant'
  }
]

export const CAMPUS_CONTEXTS = [
  { id: 'all', name: 'Prayosha Privilege (All)', short: 'Prayosha Privilege', badge: 'Surat Campus' },
  { id: 'restaurant', name: 'Fine-Dine Restaurant & POS', short: 'Fine-Dine POS', badge: '140 Seats' },
  { id: 'banquet', name: 'Grand Crystal Ballroom', short: 'Crystal Ballroom', badge: '1,200 Pax' },
  { id: 'lawn', name: 'Prayosha Royal Green Lawn', short: 'Royal Green Lawn', badge: '2,500 Pax' },
  { id: 'rooms', name: 'Destination Wedding Rooms', short: 'Wedding Suites', badge: '48 Units' }
]

export const useAuthStore = defineStore('auth', () => {
  const savedUser = localStorage.getItem('prayosha_auth_user')
  const user = ref(savedUser ? JSON.parse(savedUser) : null)
  const activeCampusId = ref(localStorage.getItem('prayosha_campus_id') || 'all')
  const toasts = ref([])

  const isAuthenticated = computed(() => !!user.value)
  const activeCampus = computed(() =>
    CAMPUS_CONTEXTS.find(c => c.id === activeCampusId.value) || CAMPUS_CONTEXTS[0]
  )

  const notify = (message, type = 'success', duration = 3500) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, message, type })
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, duration)
  }

  const dismissToast = (id) => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  const setCampus = (campusId) => {
    activeCampusId.value = campusId
    localStorage.setItem('prayosha_campus_id', campusId)
    const found = CAMPUS_CONTEXTS.find(c => c.id === campusId)
    if (found) {
      notify(`Switched active context to ${found.name}`, 'info', 2200)
    }
  }

  const login = async ({ username, pin }) => {
    const cleanUser = (username || '').trim().toLowerCase()
    const cleanPin = (pin || '').trim()

    if (!cleanPin || cleanPin.length !== 4) {
      return { success: false, message: 'Please enter a valid 4-digit PIN.' }
    }

    // Try live backend PIN verification first
    try {
      const res = await apiClient.post('/users/verify-pin', { pinCode: cleanPin })
      if (res?.success && res.user) {
        const loggedUser = {
          id: res.user.id,
          username: cleanUser || res.user.name.split(' ')[0].toLowerCase(),
          name: res.user.name,
          role: res.user.role,
          initials: res.user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
          section: res.user.assignedSection || 'All Campus Zones'
        }
        user.value = loggedUser
        localStorage.setItem('prayosha_auth_user', JSON.stringify(loggedUser))
        notify('Login successful! Welcome to Prayosha Privilege ERP.', 'success')
        return { success: true, user: loggedUser }
      }
    } catch {
      // Fallback to built-in staff directory if mockDb user doesn't carry a PIN yet
    }

    const demoMatch = DEMO_USERS.find(u =>
      u.pin === cleanPin && (!cleanUser || u.username === cleanUser || u.name.toLowerCase().includes(cleanUser))
    ) || (cleanPin === '1234' ? { ...DEMO_USERS[0], username: cleanUser || 'admin' } : null)

    if (demoMatch) {
      const loggedUser = {
        id: demoMatch.id,
        username: demoMatch.username,
        name: demoMatch.name,
        role: demoMatch.role,
        initials: demoMatch.initials,
        section: demoMatch.section
      }
      user.value = loggedUser
      localStorage.setItem('prayosha_auth_user', JSON.stringify(loggedUser))
      notify('Login successful! Welcome to Prayosha Privilege ERP.', 'success')
      return { success: true, user: loggedUser }
    }

    return { success: false, message: 'Invalid username or 4-digit PIN. Try admin / 1234.' }
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('prayosha_auth_user')
    notify('You have been securely signed out.', 'success')
  }

  return {
    user,
    isAuthenticated,
    activeCampusId,
    activeCampus,
    toasts,
    notify,
    dismissToast,
    setCampus,
    login,
    logout
  }
})
