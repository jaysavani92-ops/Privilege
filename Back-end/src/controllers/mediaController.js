import { mockDb } from '../data/mockDb.js'
import { 
  getPresignedUploadUrl, 
  uploadBufferToR2, 
  deleteFromR2, 
  isR2Configured, 
  bucketName 
} from '../config/r2.js'

export const getUploadPresignedUrl = async (req, res) => {
  try {
    const { fileName, mimeType = 'image/jpeg', category = 'general' } = req.body
    if (!fileName) {
      return res.status(400).json({ success: false, message: 'fileName is required' })
    }

    const cleanName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_')
    const key = `${category}/${Date.now()}-${cleanName}`

    const presigned = await getPresignedUploadUrl({ key, mimeType })

    // Register media in database
    const newMediaAsset = {
      id: `med-${Date.now()}`,
      fileName,
      key,
      category,
      fileSize: 'Pending Upload',
      publicUrl: presigned.publicUrl,
      uploadedAt: new Date().toISOString(),
      isSimulated: presigned.isSimulated
    }

    mockDb.media.unshift(newMediaAsset)

    return res.json({
      success: true,
      message: presigned.isSimulated 
        ? 'R2 in simulation mode (credentials pending). Direct mock upload URL generated.' 
        : 'Cloudflare R2 presigned upload URL generated.',
      data: {
        uploadUrl: presigned.uploadUrl,
        publicUrl: presigned.publicUrl,
        key: presigned.key,
        mediaAsset: newMediaAsset,
        isSimulated: presigned.isSimulated
      }
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const directUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' })
    }

    const { category = 'general', description = '' } = req.body
    const file = req.file
    const cleanName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')
    const key = `${category}/${Date.now()}-${cleanName}`

    const uploadResult = await uploadBufferToR2({
      buffer: file.buffer,
      key,
      mimeType: file.mimetype,
      metadata: { originalName: file.originalname }
    })

    const sizeFormatted = (file.size / (1024 * 1024)).toFixed(2) + ' MB'

    const newMedia = {
      id: `med-${Date.now()}`,
      fileName: file.originalname,
      key: uploadResult.key,
      category,
      fileSize: sizeFormatted,
      publicUrl: uploadResult.publicUrl,
      description,
      uploadedAt: new Date().toISOString(),
      isSimulated: uploadResult.isSimulated
    }

    mockDb.media.unshift(newMedia)

    return res.status(201).json({
      success: true,
      message: 'Media uploaded successfully to Cloudflare R2',
      data: newMedia
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const getMediaList = async (req, res) => {
  try {
    const { category } = req.query
    let media = [...mockDb.media]

    if (category && category !== 'all') {
      media = media.filter(m => m.category === category)
    }

    return res.json({
      success: true,
      data: media,
      meta: {
        total: media.length,
        isR2Configured: isR2Configured(),
        bucketName
      }
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params
    const index = mockDb.media.findIndex(m => m.id === id || m.key === id)
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Media asset not found' })
    }

    const item = mockDb.media[index]
    await deleteFromR2(item.key)
    mockDb.media.splice(index, 1)

    return res.json({ success: true, message: 'Media removed successfully' })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
