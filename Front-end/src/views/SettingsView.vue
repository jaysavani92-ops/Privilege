<template>
  <div class="space-y-6 max-w-5xl">
    <div>
      <h2 class="text-xl font-bold text-white tracking-tight">Cloud & Database Integrations</h2>
      <p class="text-xs text-slate-400">Connection guides and credentials for Supabase PostgreSQL and Cloudflare R2 Media Storage</p>
    </div>

    <!-- Status Overview Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <!-- Supabase Card -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 font-bold flex items-center justify-center text-sm border border-emerald-500/30">
              ⚡
            </div>
            <div>
              <h3 class="font-bold text-white text-sm">Supabase Database</h3>
              <p class="text-[11px] text-slate-400">PostgreSQL with Auth & Realtime</p>
            </div>
          </div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Schema Ready
          </span>
        </div>

        <p class="text-xs text-slate-300 leading-relaxed">
          The ERP schema file is ready at <code class="text-emerald-400">Back-end/db/schema.sql</code>. Once you create your Supabase project, simply paste and run the SQL script in your Supabase SQL Editor.
        </p>

        <div class="bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono text-[11px] space-y-1 text-slate-400">
          <div><span class="text-slate-400">SUPABASE_URL=</span><span class="text-white">https://your-id.supabase.co</span></div>
          <div><span class="text-slate-400">SUPABASE_ANON_KEY=</span><span class="text-white">your-anon-key</span></div>
          <div><span class="text-slate-400">SUPABASE_SERVICE_ROLE_KEY=</span><span class="text-white">your-secret-key</span></div>
        </div>
      </div>

      <!-- Cloudflare R2 Card -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-400 font-bold flex items-center justify-center text-sm border border-sky-500/30">
              ☁️
            </div>
            <div>
              <h3 class="font-bold text-white text-sm">Cloudflare R2 Storage</h3>
              <p class="text-[11px] text-slate-400">S3-Compatible High-Speed Media CDN</p>
            </div>
          </div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
            S3 Client Ready
          </span>
        </div>

        <p class="text-xs text-slate-300 leading-relaxed">
          The backend uses <code class="text-sky-400">@aws-sdk/client-s3</code> to connect directly to your Cloudflare R2 bucket for banquet images, contracts, and menu dish media.
        </p>

        <div class="bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono text-[11px] space-y-1 text-slate-400">
          <div><span class="text-slate-400">CLOUDFLARE_R2_ACCOUNT_ID=</span><span class="text-white">your-account-id</span></div>
          <div><span class="text-slate-400">CLOUDFLARE_R2_ACCESS_KEY_ID=</span><span class="text-white">your-access-key</span></div>
          <div><span class="text-slate-400">CLOUDFLARE_R2_BUCKET_NAME=</span><span class="text-white">prayosha-privilege-media</span></div>
        </div>
      </div>
    </div>

    <!-- Step-by-Step Activation Guide -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
      <h3 class="font-bold text-white text-base">Quick 3-Step Setup When You Create Accounts</h3>
      
      <div class="space-y-3 text-xs">
        <div class="flex items-start space-x-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
          <span class="w-6 h-6 rounded-full bg-brand-500 text-slate-950 font-bold flex items-center justify-center shrink-0">1</span>
          <div>
            <h4 class="font-bold text-white">Create Supabase Project & Run Schema</h4>
            <p class="text-slate-400 mt-0.5">
              Go to <a href="https://supabase.com" target="_blank" class="text-brand-400 underline">supabase.com</a>, create a free project. Open the <strong>SQL Editor</strong> tab and paste the contents of <code class="text-brand-300">Back-end/db/schema.sql</code> and click <strong>Run</strong>. (Optionally run <code class="text-brand-300">Back-end/db/seed.sql</code> to seed Surat dining tables and banquet halls).
            </p>
          </div>
        </div>

        <div class="flex items-start space-x-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
          <span class="w-6 h-6 rounded-full bg-brand-500 text-slate-950 font-bold flex items-center justify-center shrink-0">2</span>
          <div>
            <h4 class="font-bold text-white">Create Cloudflare R2 Bucket & API Token</h4>
            <p class="text-slate-400 mt-0.5">
              Go to <a href="https://dash.cloudflare.com" target="_blank" class="text-sky-400 underline">dash.cloudflare.com</a> &rarr; R2 &rarr; Create Bucket named <code class="text-sky-300">prayosha-privilege-media</code>. Under <em>Manage R2 API Tokens</em>, generate an API token with Read & Write permissions.
            </p>
          </div>
        </div>

        <div class="flex items-start space-x-3 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
          <span class="w-6 h-6 rounded-full bg-brand-500 text-slate-950 font-bold flex items-center justify-center shrink-0">3</span>
          <div>
            <h4 class="font-bold text-white">Paste Keys into Back-end/.env and Restart</h4>
            <p class="text-slate-400 mt-0.5">
              Replace the placeholder values in <code class="text-emerald-400">Back-end/.env</code> with your keys. The backend auto-detects them and connects immediately without modifying any application code!
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
