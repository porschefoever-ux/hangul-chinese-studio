#!/usr/bin/env python3
"""
Optional local server for 韓文漢字橋.
Serves static files AND provides /api/tts?text=<hangul> powered by macOS native Yuna (ko_KR)
with disk caching so ANY custom syllable in Step 4 plays studio-crisp Korean audio!
"""
import hashlib
import os
import subprocess
import tempfile
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CACHE_DIR = ROOT / "audio" / "cache"
CACHE_DIR.mkdir(parents=True, exist_ok=True)


def get_or_create_tts(text: str) -> Path:
    h = hashlib.sha1(text.encode("utf-8")).hexdigest()[:12]
    mp3_path = CACHE_DIR / f"dyn_{h}.mp3"
    if mp3_path.exists() and mp3_path.stat().st_size > 400:
        return mp3_path

    with tempfile.NamedTemporaryFile(suffix=".aiff", delete=False) as tmp:
        aiff_path = tmp.name
    try:
        subprocess.run(["say", "-v", "Yuna", "-r", "165", "-o", aiff_path, text], check=True)
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", aiff_path,
                "-af", "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,volume=1.35",
                "-c:a", "libmp3lame", "-b:a", "64k",
                str(mp3_path),
            ],
            check=True,
        )
    finally:
        if os.path.exists(aiff_path):
            os.remove(aiff_path)
    return mp3_path


class StudioHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/tts":
            qs = urllib.parse.parse_qs(parsed.query)
            text = (qs.get("text") or [""])[0].strip()[:40]
            if not text:
                self.send_error(400, "Missing text")
                return
            try:
                mp3 = get_or_create_tts(text)
                data = mp3.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "audio/mpeg")
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "public, max-age=86400")
                self.end_headers()
                self.wfile.write(data)
            except Exception as exc:
                self.send_error(500, str(exc))
            return
        super().do_GET()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8765"))
    print(f"韓文漢字橋啟動中 → http://127.0.0.1:{port}")
    ThreadingHTTPServer(("127.0.0.1", port), StudioHandler).serve_forever()
