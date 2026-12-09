import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
// Bounded binary transfer workaround. Assemble the exact MPEG payload without
// transcoding. Retire segments when normal single-file Git upload is available.
const destination = "public/audio/Song-Phi-Tam-v5-v6.mp3";
const expected = "d969e03aa39d2ac3573c7f92807a7bc6978c0a56d88bb2664a4ac1f618a78c9d";
function verify(bytes) {
  if (bytes.length !== 5996736 || createHash("sha256").update(bytes).digest("hex") !== expected) {
    throw new Error("Phi Tâm delivery payload integrity mismatch");
  }
}
if (existsSync(destination)) {
  verify(readFileSync(destination));
} else {
  const parts = Array.from({length:10}, (_,i) => readFileSync("assets/audio-transfer/phi-tam/" + String(i+1).padStart(2,"0") + ".mp3"));
  const bytes = Buffer.concat(parts);
  verify(bytes);
  writeFileSync(destination,bytes);
}
console.log("Phi Tâm: exact selected audio payload verified.");
