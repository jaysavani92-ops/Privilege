<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Cloudflare R2 Media Storage Vault</h2>
          <span class="text-xs bg-sky-950 text-sky-400 border border-sky-800 px-2 py-0.5 rounded font-mono">
            S3-Compatible CDN
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Store high-resolution banquet hall photographs, catering menus, decoration themes, and scanned event contracts.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <label class="cursor-pointer inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-slate-950 font-bold text-xs shadow transition">
          <UploadCloud class="w-4 h-4" />
          <span>Upload Media to R2</span>
          <input type="file" @change="handleFileUpload" class="hidden" accept="image/*,application/pdf" />
        </label>
      </div>
    </div>

    <!-- Category Filter -->
    <div class="flex items-center space-x-2">
      <button
        v-for="cat in ['all', 'hall_showcase', 'dish_photo', 'contract_pdf']"
        :key="cat"
        @click="activeCategory = cat"
        class="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition"
        :class="activeCategory === cat ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800'"
      >
        {{ cat.replace('_', ' ') }}
      </button>
    </div>

    <!-- Media Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      <div
        v-for="asset in filteredMedia"
        :key="asset.id"
        class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition flex flex-col justify-between"
      >
        <div class="h-44 bg-slate-950 relative overflow-hidden group">
          <img :src="asset.publicUrl" :alt="asset.fileName" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition p-3 flex flex-col justify-end">
            <span class="text-[10px] text-sky-300 font-mono truncate">{{ asset.key }}</span>
          </div>
        </div>

        <div class="p-3.5 space-y-2">
          <div>
            <p class="font-bold text-white text-xs truncate">{{ asset.fileName }}</p>
            <p class="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{{ asset.description || asset.category }}</p>
          </div>

          <div class="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
            <span class="text-slate-400 font-mono">{{ asset.fileSize }}</span>
            <div class="flex items-center space-x-2">
              <a
                :href="asset.publicUrl"
                target="_blank"
                class="text-sky-400 hover:text-sky-300 font-semibold"
              >
                View
              </a>
              <button
                @click="removeMedia(asset.id)"
                class="text-rose-400 hover:text-rose-300"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { UploadCloud } from 'lucide-vue-next'
import { mediaApi } from '@/api/mediaApi'

const mediaList = ref([])
const activeCategory = ref('all')

const loadMedia = async () => {
  try {
    const res = await mediaApi.getMediaList()
    if (res.success) {
      mediaList.value = res.data
    }
  } catch (err) {
    console.error('Failed to load media:', err)
  }
}

const filteredMedia = computed(() => {
  if (activeCategory.value === 'all') return mediaList.value
  return mediaList.value.filter(m => m.category === activeCategory.value)
})

const handleFileUpload = async (e) => {
  const file = e.target.files[0]
  if (!file) return

  const formData = new FormData()
  formData.append('file', file)
  formData.append('category', 'hall_showcase')
  formData.append('description', file.name)

  try {
    const res = await mediaApi.uploadDirect(formData)
    if (res.success) {
      mediaList.value.unshift(res.data)
      alert(`✅ Uploaded "${file.name}" to Cloudflare R2!`)
    }
  } catch (err) {
    alert(err.message || 'Upload failed')
  }
}

const removeMedia = async (id) => {
  if (!confirm('Are you sure you want to remove this media asset?')) return
  try {
    const res = await mediaApi.deleteMedia(id)
    if (res.success) {
      mediaList.value = mediaList.value.filter(m => m.id !== id)
    }
  } catch (err) {
    alert(err.message || 'Delete failed')
  }
}

onMounted(() => {
  loadMedia()
})
</script>
