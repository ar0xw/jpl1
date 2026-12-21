// Generate audio hafalan (MP3) supaya putaran tetap jalan saat aplikasi lain
// dibuka atau layar dikunci: TTS browser berhenti, pemutaran media tidak.
//
// Jalankan: node scripts/gen-hafalan-audio.mjs
// Butuh `edge-tts` di PATH (atau set EDGE_TTS=/path/ke/edge-tts).
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'audio', 'hafalan');
const ttsBin = process.env.EDGE_TTS || 'edge-tts';

function loadScript(file, expose) {
  const ctx = { console };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(path.join(root, file), 'utf8') + `;globalThis.${expose}=${expose};`, ctx);
  return ctx[expose];
}

const vo = loadScript('data/vocab.js', 'VOCAB_DATA');
const imj = loadScript('data/imjapan.js', 'IMJAPAN_VOCAB');
const sifatDetail = loadScript('data/sifat-detail.js', 'SIFAT_DETAIL_VOCAB');

const work = vo.filter((v) => v.category === 'kerja' && v.num <= 96);
const thing = vo.filter((v) => v.category === 'benda' && v.num <= 96);
const sifat = vo.filter((v) => v.category === 'sifat');
const sifat2 = sifatDetail.map((v) => ({ kana: v.kana, indonesian: v.indonesian }));
const kotoba = imj.filter((v) => v.bab >= 1 && v.bab <= 4).map((v) => ({ kana: v.jp, indonesian: v.arti }));

// Teks Indonesian dibersihkan sama seperti di halaman (pemisah "/" jadi koma).
const cleanId = (text) => String(text).replace(/\s*\/\s*/g, ', ').replace(/[()]/g, ' ');

const jobs = new Map();
const add = (lang, raw) => {
  const text = lang === 'id' ? cleanId(raw) : String(raw);
  const key = `${lang}|${text}`;
  if (jobs.has(key)) return;
  const hash = createHash('sha1').update(key).digest('hex').slice(0, 10);
  jobs.set(key, { lang, text, file: `${lang}-${hash}.mp3` });
};
[...work, ...thing, ...sifat, ...sifat2, ...kotoba].forEach((v) => {
  add('ja', v.kana);
  add('id', v.indonesian);
});

mkdirSync(outDir, { recursive: true });
const voiceFor = (lang) => (lang === 'ja' ? 'ja-JP-NanamiNeural' : 'id-ID-GadisNeural');

// edge-tts menambahkan jeda hening di awal/akhir klip (bisa >1 detik).
// Potong supaya pergantian kata tidak terasa lambat.
function trimSilence(file) {
  return new Promise((resolve) => {
    const tmp = file.replace(/\.mp3$/, '.trim.mp3');
    const filter = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,'
      + 'areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse';
    execFile('ffmpeg', ['-v', 'error', '-y', '-i', file, '-af', filter, '-c:a', 'libmp3lame', '-q:a', '4', tmp], { timeout: 60000 }, (err) => {
      if (err) { resolve(false); return; }
      try { renameSync(tmp, file); resolve(true); } catch { resolve(false); }
    });
  });
}

function run(job) {
  return new Promise((resolve) => {
    const target = path.join(outDir, job.file);
    if (existsSync(target)) { resolve(true); return; }
    let tries = 0;
    const attempt = () => {
      tries += 1;
      execFile(ttsBin, ['--voice', voiceFor(job.lang), '--text', job.text, '--write-media', target], { timeout: 60000 }, async (err) => {
        if (!err) { await trimSilence(target); resolve(true); return; }
        if (tries < 3) { attempt(); return; }
        console.warn('gagal', job.lang, job.text);
        resolve(false);
      });
    };
    attempt();
  });
}

const list = [...jobs.values()];
const manifest = {};
let done = 0;
const queue = list.slice();
async function worker() {
  while (queue.length) {
    const job = queue.shift();
    const ok = await run(job);
    done += 1;
    if (ok) manifest[`${job.lang}|${job.text}`] = `audio/hafalan/${job.file}`;
    if (done % 25 === 0) console.log(`${done}/${list.length}`);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
const js = '// Dibuat oleh scripts/gen-hafalan-audio.mjs. Jangan diedit manual.\n'
  + 'window.HAFALAN_AUDIO = ' + JSON.stringify(sorted, null, 0) + ';\n';
writeFileSync(path.join(root, 'data', 'hafalan-audio.js'), js);
console.log(`selesai: ${Object.keys(sorted).length}/${list.length} klip`);
