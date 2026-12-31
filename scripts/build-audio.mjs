import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const audioDir = path.join(root, "public", "audio");
fs.mkdirSync(audioDir, { recursive: true });

const beats = [
  { id: "hook", text: "Poyraz telefonunu kaybetti. Ama telefon, ondan hiç uzaklaşmamıştı." },
  { id: "search", text: "Önce koltuğun altına baktı. Sonra yastıkları kaldırdı. Hatta buzdolabını bile açtı. Belki telefon soğumaya gitmiştir diye düşündü." },
  { id: "help", text: "Evdekilere seslendi. Telefonumu gören var mı? Herkes aynı anda hayır dedi. Poyraz daha da panikledi." },
  { id: "clue", text: "Sonra telefonun ışığını açıp karanlık köşelere bakmaya başladı. Bir yandan da telefonunu aramaya devam etti." },
  { id: "reveal", text: "Tam pes edecekken annesi sordu: Poyraz, elindeki ne? Poyraz aşağı baktı. Evet. Telefon." },
  { id: "twist", text: "Meğer başından beri telefonunun feneriyle telefonunu arıyormuş. Üstelik telefonun ekranında açık olan uygulama da kamera değil, el feneriydi." },
  { id: "button", text: "Poyraz rahatladı. Sonra annesi sordu: Peki buzdolabına neden baktın? Poyraz sustu. Onun da cevabını henüz bulamamıştı." }
];

const run = (bin, args) => execFileSync(bin, args, { stdio: "inherit" });
const capture = (bin, args) => execFileSync(bin, args, { encoding: "utf8" }).trim();
const durations = [];
for (let i = 0; i < beats.length; i++) {
  const out = path.join(audioDir, `beat-${i + 1}.wav`);
  run("espeak-ng", ["-v", "tr", "-s", "148", "-p", "48", "-a", "175", "-w", out, beats[i].text]);
  const seconds = Number(capture("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", out]));
  durations.push({ ...beats[i], file: `beat-${i + 1}.wav`, duration: seconds });
}
const gap = 0.28;
let cursor = 0;
const timed = durations.map((b) => {
  const item = { ...b, start: cursor, end: cursor + b.duration };
  cursor = item.end + gap;
  return item;
});
const list = timed.map((b) => `file '${path.join(audioDir, b.file)}'`).join("\\n");
fs.writeFileSync(path.join(audioDir, "concat.txt"), list + "\n");
run("ffmpeg", ["-y", "-f", "concat", "-safe", "0", "-i", path.join(audioDir, "concat.txt"), "-ar", "48000", "-ac", "2", path.join(audioDir, "narration.wav")]);
fs.writeFileSync(path.join(root, "src", "timing.json"), JSON.stringify({ beats: timed, duration: cursor }, null, 2));
console.log(`Narration built: ${cursor.toFixed(2)} seconds`);
