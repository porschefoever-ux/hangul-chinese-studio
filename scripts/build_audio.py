#!/usr/bin/env python3
"""
Generate real Korean pronunciation MP3 files using macOS native Yuna (ko_KR) voice + ffmpeg,
and emit audio-manifest.js so the web app works with 100% reliable audio even via file://.
"""
import concurrent.futures
import hashlib
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "data.js"
AUDIO_DIR = ROOT / "audio"
MANIFEST_JS = ROOT / "audio-manifest.js"

# Extra strings used directly in UI / composer / hero / batchim chips
EXTRA_STRINGS = [
    "안녕하세요", "안녕", "안", "녕", "가", "고", "한", "국", "심", "학",
    "아", "어", "오", "우", "으", "이", "야", "여", "요", "유",
    "애", "에", "얘", "예", "와", "워", "왜", "외", "웨", "위", "의",
    "나", "다", "타", "라", "마", "바", "파", "카", "사", "자", "차", "하",
    "까", "따", "빠", "싸", "짜",
    "산", "중", "공", "삼", "감", "일", "철", "실", "약", "십", "밥", "입", "맛", "옷", "꽃",
    "물 주세요", "천천히 말해 주세요", "감사합니다", "고마워요", "사랑해요", "괜찮아요",
    "생", "전", "화", "식", "당", "기", "분", "항", "병", "원", "족", "문", "리", "두", "부", "소", "주", "인",
    "강", "남", "서", "울", "부", "산", "김", "치", "라", "면", "커", "피", "민", "수", "영", "호"
]


def extract_korean_phrases():
    text = DATA_JS.read_text(encoding="utf-8")
    # Run node to dump HANGUL_DATA cleanly as JSON
    node_script = (
        "const fs=require('fs'), vm=require('vm');"
        "const c=fs.readFileSync(process.argv[1],'utf8');"
        "const ctx={}; vm.createContext(ctx);"
        "vm.runInContext(c+'; globalThis.D=HANGUL_DATA;', ctx);"
        "console.log(JSON.stringify(ctx.D));"
    )
    res = subprocess.run(["node", "-e", node_script, str(DATA_JS)], capture_output=True, text=True, check=True)
    data = json.loads(res.stdout)

    phrases = set(EXTRA_STRINGS)

    for key in ["basicVowels", "yVowels", "compoundVowels", "consonants", "doubleConsonants"]:
        for item in data[key]:
            if item.get("speak"):
                phrases.add(item["speak"].strip())
            if item.get("exampleSpeak"):
                phrases.add(item["exampleSpeak"].strip())

    for b in data["batchimRules"]:
        if b.get("speak"):
            phrases.add(b["speak"].strip())
            for part in b["speak"].split(","):
                p = part.strip()
                if p:
                    phrases.add(p)

    for hw in data["hanjaWords"]:
        kr = hw["kr"].strip()
        phrases.add(kr)
        # Also add every individual syllable so user can click each Hanja-Hangul chip!
        for ch in kr:
            if "\uac00" <= ch <= "\ud7a3":
                phrases.add(ch)

    for r in data["hanjaRoots"]:
        phrases.add(r["kr"].strip())
        for w in r["words"]:
            kr = w["kr"].strip()
            phrases.add(kr)
            for ch in kr:
                if "\uac00" <= ch <= "\ud7a3":
                    phrases.add(ch)

    for m in data["mnemonicWords"]:
        kr = re.sub(r"[?!.\s]+$", "", m["kr"].strip())
        phrases.add(m["kr"].strip())
        phrases.add(kr)

    for ch in data["composer"]["hanjaDict"].keys():
        phrases.add(ch)

    return sorted(p for p in phrases if p)


def slug_for(text: str) -> str:
    h = hashlib.sha1(text.encode("utf-8")).hexdigest()[:10]
    return f"ko_{h}.mp3"


def synthesize_one(text: str) -> tuple[str, str]:
    filename = slug_for(text)
    out_mp3 = AUDIO_DIR / filename
    if out_mp3.exists() and out_mp3.stat().st_size > 800:
        return text, f"audio/{filename}"

    with tempfile.NamedTemporaryFile(suffix=".aiff", delete=False) as tmp:
        aiff_path = tmp.name

    try:
        # Clean punctuation only for TTS clarity where needed
        tts_text = text.replace(",", " ")
        subprocess.run(["say", "-v", "Yuna", "-r", "165", "-o", aiff_path, tts_text], check=True)
        # Convert to clean normalized MP3, trimming excess trailing silence
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", aiff_path,
                "-af", "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,volume=1.35",
                "-c:a", "libmp3lame", "-b:a", "64k",
                str(out_mp3),
            ],
            check=True,
        )
        if out_mp3.stat().st_size < 400:
            raise RuntimeError(f"Generated empty audio for {text!r}")
    finally:
        if os.path.exists(aiff_path):
            os.remove(aiff_path)

    return text, f"audio/{filename}"


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    phrases = extract_korean_phrases()
    print(f"Generating Korean audio for {len(phrases)} items using macOS Yuna...")

    manifest = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for text, rel_path in ex.map(synthesize_one, phrases):
            manifest[text] = rel_path

    js_content = (
        "// Auto-generated native Korean audio manifest (Voice: Yuna ko_KR)\n"
        f"const AUDIO_MANIFEST = {json.dumps(manifest, ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_JS.write_text(js_content, encoding="utf-8")
    total_kb = sum(p.stat().st_size for p in AUDIO_DIR.glob("*.mp3")) / 1024
    print(f"Done! {len(manifest)} clips generated ({total_kb:.1f} KB total) -> {MANIFEST_JS.name}")


if __name__ == "__main__":
    main()
