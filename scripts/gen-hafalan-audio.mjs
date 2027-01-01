// Generate audio hafalan (MP3) supaya putaran tetap jalan saat aplikasi lain
// dibuka atau layar dikunci: TTS browser berhenti, pemutaran media tidak.
//
// Jalankan: node scripts/gen-hafalan-audio.mjs
// Butuh `edge-tts` di PATH (atau set EDGE_TTS=/path/ke/edge-tts).
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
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

// Samakan dengan bacaan di kosakata.html/tekisuto.html supaya kunci klip cocok.
const jpReading = (text) => String(text || '')
  .replace(/([\u3400-\u9fff々]+)[（(]([^（）()]+)[）)]/g, (_, kanji, reading) => reading.split(/[、,]/)[0].trim())
  .replace(/[（(][^（）()]*[）)]/g, '')
  .trim();

// Teks Indonesian dibersihkan sama seperti di halaman (pemisah "/" jadi koma).
const cleanId = (text) => String(text).replace(/\s*\/\s*/g, ', ').replace(/[()]/g, ' ');

const jobs = new Map();
const add = (lang, raw) => {
  const text = lang === 'id' ? cleanId(raw) : String(raw);
  if (!text.trim()) return;
  const key = `${lang}|${text}`;
  if (jobs.has(key)) return;
  const hash = createHash('sha1').update(key).digest('hex').slice(0, 10);
  jobs.set(key, { lang, text, file: `${lang}-${hash}.mp3` });
};

// VOCAB_DATA: raw kana untuk hafalan-4-lembar, bacaan normal untuk kosakata.
vo.filter((v) => v.category !== 'pertanian').forEach((v) => {
  const kana = v.kana || v.kanji || '';
  add('ja', kana);
  add('ja', jpReading(kana));
  add('id', v.indonesian);
});

sifatDetail.forEach((v) => {
  add('ja', v.kana);
  add('ja', jpReading(v.kana));
  add('id', v.indonesian);
});

// Tekisuto no Kotoba Bab 1-25 (878 kata).
imj.forEach((v) => {
  add('ja', jpReading(v.jp));
  add('id', v.arti);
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

function hasValidFile(target) {
  try { return existsSync(target) && statSync(target).size > 200; } catch { return false; }
}

function run(job) {
  return new Promise((resolve) => {
    const target = path.join(outDir, job.file);
    if (hasValidFile(target)) { resolve(true); return; }
    let tries = 0;
    const attempt = () => {
      tries += 1;
      execFile(ttsBin, ['--voice', voiceFor(job.lang), '--text', job.text, '--write-media', target], { timeout: 60000 }, async (err) => {
        if (!err && hasValidFile(target)) { await trimSilence(target); resolve(true); return; }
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
await Promise.all(Array.from({ length: 8 }, worker));

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
const js = '// Dibuat oleh scripts/gen-hafalan-audio.mjs. Jangan diedit manual.\n'
  + 'window.HAFALAN_AUDIO = ' + JSON.stringify(sorted, null, 0) + ';\n';
writeFileSync(path.join(root, 'data', 'hafalan-audio.js'), js);
console.log(`selesai: ${Object.keys(sorted).length}/${list.length} klip`);
