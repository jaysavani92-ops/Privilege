import { mockDb } from '../data/mockDb.js'
import { getSupabase, isSupabaseConfigured } from '../config/supabase.js'

export const getHalls = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      const supabase = getSupabase()
      const { data, error } = await supabase.from('banquet_halls').select('*')
      if (!error && data && data.length > 0) {
        return res.json({ success: true, data })
      }
    }
    return res.json({ success: true, data: mockDb.halls })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const getCateringPackages = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      const supabase = getSupabase()
      const { data, error } = await supabase.from('catering_packages').select('*')
      if (!error && data && data.length > 0) {
        return res.json({ success: true, data })
      }
    }
    return res.json({ success: true, data: mockDb.cateringPackages })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const getBookings = async (req, res) => {
  try {
    const { status, date } = req.query
    let bookings = [...mockDb.bookings]

    if (status) {
      bookings = bookings.filter(b => b.status === status)
    }
    if (date) {
      bookings = bookings.filter(b => b.eventDate === date)
    }

    return res.json({ success: true, data: bookings })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params
    const booking = mockDb.bookings.find(b => b.id === id || b.bookingCode === id)
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Banquet booking not found' })
    }
    return res.json({ success: true, data: booking })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createBooking = async (req, res) => {
  try {
    const {
      hallId,
      eventType,
      eventDate,
      slot,
      customerName,
      customerPhone,
      customerEmail,
      expectedPax,
      cateringPackageId,
      decorCharges = 0,
      djSoundCharges = 0,
      extraServicesCharges = 0,
      discountAmount = 0,
      advanceReceived = 0,
      specialRequests = ''
    } = req.body

    const hall = mockDb.halls.find(h => h.id === hallId) || mockDb.lawns.find(l => l.id === hallId)
    if (!hall) {
      return res.status(400).json({ success: false, message: 'Invalid banquet hall or lawn selected' })
    }

    // Slot conflict check for confirmed/tentative bookings on same venue & date
    const conflict = mockDb.bookings.find(b => {
      if (b.hallId !== hall.id || b.eventDate !== eventDate || b.status === 'cancelled') return false
      if (b.slot === 'full_day' || slot === 'full_day') return true
      return b.slot === slot
    })
    if (conflict) {
      return res.status(409).json({
        success: false,
        message: `Venue "${hall.name}" is already booked on ${eventDate} (${conflict.slotDisplay}) under ${conflict.bookingCode}.`
      })
    }

    const pkg = (mockDb.cateringPackages || []).find(p => p.id === cateringPackageId)
    const perPlateRate = pkg ? (pkg.perPlatePrice ?? pkg.pricePerPlate ?? 650) : 650
    const paxCount = Number(expectedPax) || 100
    const cateringAmount = paxCount * perPlateRate
    const hallRent = hall.sessionRate ?? hall.rentalRate ?? 0

    const subtotal = Number(cateringAmount) + Number(hallRent) + Number(decorCharges) + Number(djSoundCharges) + Number(extraServicesCharges) - Number(discountAmount)
    const gstPct = mockDb.businessSettings?.banquetGstPct ?? 18
    const taxAmount = Math.round(subtotal * (gstPct / 100))
    const grandTotal = subtotal + taxAmount
    const advance = Number(advanceReceived) || 0
    const balanceDue = Math.max(0, grandTotal - advance)

    const slotLabels = {
      morning_lunch: 'Morning (10:00 AM - 03:30 PM)',
      evening_dinner: 'Evening (06:30 PM - 11:30 PM)',
      full_day: 'Full Day (09:00 AM - 11:30 PM)'
    }

    const nextCodeNum = mockDb.bookings.length + 2601
    const newBooking = {
      id: `bk-${Date.now()}`,
      bookingCode: `PP-BNQ-${nextCodeNum}`,
      hallId: hall.id,
      hallName: hall.name,
      eventType,
      eventDate,
      slot,
      slotDisplay: slotLabels[slot] || slot,
      customerName,
      customerPhone,
      customerEmail,
      expectedPax: paxCount,
      cateringPackageId: pkg ? pkg.id : null,
      cateringPackageName: pkg ? (pkg.packageName || pkg.name) : 'Custom Package',
      perPlateRate,
      cateringAmount,
      hallRent,
      decorCharges: Number(decorCharges),
      djSoundCharges: Number(djSoundCharges),
      extraServicesCharges: Number(extraServicesCharges),
      discountAmount: Number(discountAmount),
      gstPct,
      taxAmount,
      grandTotal,
      advanceReceived: advance,
      balanceDue,
      status: advance > 0 ? 'confirmed' : 'tentative',
      specialRequests,
      createdAt: new Date().toISOString()
    }

    mockDb.bookings.unshift(newBooking)

    return res.status(201).json({
      success: true,
      message: 'Banquet event successfully booked!',
      data: newBooking
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status, advancePayment } = req.body

    const booking = mockDb.bookings.find(b => b.id === id)
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' })
    }

    if (status) {
      booking.status = status
    }

    if (advancePayment && Number(advancePayment) > 0) {
      booking.advanceReceived += Number(advancePayment)
      booking.balanceDue = Math.max(0, booking.grandTotal - booking.advanceReceived)
    }

    return res.json({ success: true, message: 'Booking updated successfully', data: booking })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
