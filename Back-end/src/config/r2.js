import { 
  S3Client, 
  PutObjectCommand, 
  GetObjectCommand, 
  DeleteObjectCommand 
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import dotenv from 'dotenv'

dotenv.config()

const accountId = process.env.CLOUDFLARE_R2_ACCOUNT_ID
const accessKeyId = process.env.CLOUDFLARE_R2_ACCESS_KEY_ID
const secretAccessKey = process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY
export const bucketName = process.env.CLOUDFLARE_R2_BUCKET_NAME || 'prayosha-privilege-media'
export const publicCdnUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || 'https://media.prayoshaprivilege.com'

export const isR2Configured = () => {
  return (
    Boolean(accountId) &&
    Boolean(accessKeyId) &&
    Boolean(secretAccessKey) &&
    !accountId.includes('placeholder') &&
    !accessKeyId.includes('placeholder')
  )
}

let s3Client = null

if (isR2Configured()) {
  try {
    s3Client = new S3Client({
      region: 'auto',
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    })
    console.log('✅ Cloudflare R2 S3 Client initialized successfully')
  } catch (err) {
    console.warn('⚠️ Failed to initialize Cloudflare R2 client:', err.message)
  }
} else {
  console.info('ℹ️ Cloudflare R2 credentials not set or using placeholders. Media uploads running with simulation mode.')
}

export const getR2Client = () => s3Client

/**
 * Generate a pre-signed URL for direct browser uploads to Cloudflare R2
 */
export async function getPresignedUploadUrl({ key, mimeType, expiresIn = 3600 }) {
  if (!isR2Configured() || !s3Client) {
    return {
      uploadUrl: `/api/media/local-upload-fallback?key=${encodeURIComponent(key)}`,
      publicUrl: `${publicCdnUrl}/${key}`,
      key,
      isSimulated: true
    }
  }

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    ContentType: mimeType,
  })

  const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn })
  const publicUrl = `${publicCdnUrl.replace(/\/+$/, '')}/${key}`

  return {
    uploadUrl,
    publicUrl,
    key,
    isSimulated: false
  }
}

/**
 * Direct buffer upload to Cloudflare R2
 */
export async function uploadBufferToR2({ buffer, key, mimeType, metadata = {} }) {
  if (!isR2Configured() || !s3Client) {
    return {
      key,
      publicUrl: `https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80`,
      bucket: bucketName,
      isSimulated: true
    }
  }

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: buffer,
    ContentType: mimeType,
    Metadata: metadata
  })

  await s3Client.send(command)
  return {
    key,
    publicUrl: `${publicCdnUrl.replace(/\/+$/, '')}/${key}`,
    bucket: bucketName,
    isSimulated: false
  }
}

/**
 * Delete an object from Cloudflare R2
 */
export async function deleteFromR2(key) {
  if (!isR2Configured() || !s3Client) {
    return { success: true, isSimulated: true }
  }

  const command = new DeleteObjectCommand({
    Bucket: bucketName,
    Key: key
  })

  await s3Client.send(command)
  return { success: true, isSimulated: false }
}
