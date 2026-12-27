"""The 3-D model section of a property page ({{MODEL}}), and the stills used by the land-use ideas.

The model itself lives in _src/land3d/ (bundled to assets/land3d.js by _src/land3d/build.mjs); this file only writes the
markup around it. Same text rules as landplan.py: a Thai phrase alone in its element, numbers in data-noi18n elements.
"""
import os

import landplan

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)


def th(t):
    return landplan.th(t)


def ni(v):
    return landplan.ni(v)


def _uv(u, v):
    """Salaya's own frame: u metres in from the front road, v metres north along the frontage."""
    return 203.13 - 0.9617 * u + 0.2741 * v, 4.17 + 0.2741 * u + 0.9617 * v


MODEL = {
    "salaya": {
        "title": "หมุนดูที่ดิน <em>ได้ทั้งแปลง</em>",
        "lead": "อาคาร ต้นไม้ และถนนวางตามตำแหน่งจริง เลื่อนเวลาเพื่อดูแดดและเงาของแต่ละช่วงวัน",
        "note": "ขอบเขตแปลงตามข้อมูลของกรมที่ดิน ความสูงของอาคารและต้นไม้ประเมินจากภาพถ่าย ส่วนแบบบ้านและฟาร์มเป็นภาพแนวคิด ยังไม่มีอยู่จริงบนที่ดิน",
        "modes": [
            dict(k="now", tab="ตอนนี้", t="สภาพที่ดินวันนี้", d="ถมแล้ว มีรั้วรอบ มีโรงเรือนและอาคารเดิมกลางแปลง ด้านหน้ามีต้นไม้ใหญ่และป้อมยาม"),
            dict(k="family", tab="บ้านครอบครัว", idea=0, labels=[((72, 60), 9, "บ้านหลัก · ที่จอดรถ"), ((112, 18), 2, "สวน · สระว่ายน้ำ"), ((144, 66), 8, "บ้านพักญาติ")]),
            dict(k="farm", tab="ฟาร์มเกษตร", idea=1, labels=[((22, 70), 9, "จุดขาย · ลานจอด"), ((84, 48), 5, "โรงเรือน · แปลงปลูก")]),
            dict(k="holiday", tab="บ้านตากอากาศ", idea=2, labels=[((26, 40), 9, "ทางเข้า · สวนหน้าบ้าน"), ((76, 46), 12, "ตัวบ้าน"), ((160, 52), 5, "สวนผลไม้")]),
        ],
        "roads": [((207, 183), "ทางหลวง 4006")],
    },
}


def has(slug):
    return slug in MODEL


def _label(mode, x, y, h, inner, cls=""):
    return f'<div class="l3d-lb {cls}" data-at="{x:.1f},{y:.1f},{h}" data-mode="{mode}"><div class="l3d-pin">{inner}</div></div>'


def _labels(slug, cfg):
    d = landplan.load(slug)
    o, n, out = d["outline"], len(d["outline"]), []
    longest = max(s["len"] for s in d["sides"])
    for s in d["sides"]:
        if not (s["front"] or s["len"] >= 0.3 * longest):
            continue
        pts = [o[i] for i in s["edges"]] + [o[(s["edges"][-1] + 1) % n]]
        (mx, my), _ = landplan.polyline_mid(pts)
        val = f'{ni(landplan.num(s["len"]))}<div class="u">ม.</div>'
        out.append(_label("now dim" if s["front"] else "dim", mx, my, 2.4, (th("หน้ากว้าง") if s["front"] else "") + val, "gold"))
    for (x, y), t in cfg["roads"]:
        out.append(_label("all", x, y, 1, th(t), "road"))
    for m in cfg["modes"]:
        for (u, v), h, t in m.get("labels", []):
            out.append(_label(m["k"], *_uv(u, v), h, th(t)))
    return "\n".join("        " + q for q in out)


I = {  # one line-icon family, 24 px, stroke 1.5
    "dims": '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    "full": '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    "close": '<path d="m6 6 12 12M18 6 6 18"/>',
    "in": '<path d="M12 5v14M5 12h14"/>',
    "out": '<path d="M5 12h14"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
}


def icon(k):
    return f'<svg viewBox="0 0 24 24" aria-hidden="true">{I[k]}</svg>'


def render(slug, ver, ideas):
    """ideas: the plot's land-use ideas (title, text), whose wording the model reuses"""
    cfg = MODEL[slug]
    tabs, caps = [], []
    for i, m in enumerate(cfg["modes"]):
        on = " on" if i == 0 else ""
        idea = ideas[m["idea"]] if "idea" in m else None
        tabs.append(f'<button class="l3d-tab{on}" type="button" role="tab" aria-selected="{"true" if on else "false"}" data-mode="{m["k"]}">{m["tab"]}</button>')
        tag = '<div class="l3d-tag">ภาพแนวคิด</div>' if idea else ""
        caps.append(f'<div class="l3d-cap{on}" data-mode="{m["k"]}"><div class="l3d-cap-h"><h3 class="l3d-cap-t">{idea["t"] if idea else m["t"]}</h3>{tag}</div><p class="l3d-cap-d">{idea["d"] if idea else m["d"]}</p></div>')
    nl = "\n          "
    return f'''  <section class="l3d" id="sec-model" data-l3d="{slug}" data-ver="{ver}">
    <div class="l3d-view" tabindex="0" role="group" aria-label="โมเดล 3 มิติของที่ดิน">
      <picture><source media="(min-width:860px)" srcset="/images/{slug}/model-wide.webp"><img class="l3d-poster" src="images/{slug}/model-tall.webp" alt="โมเดล 3 มิติของที่ดินพร้อมอาคาร ต้นไม้ และถนนรอบแปลง" loading="lazy" width="780" height="1500" decoding="async"></picture>
      <div class="l3d-labels" aria-hidden="true">
{_labels(slug, cfg)}
      </div>
    </div>
    <div class="l3d-ui">
      <div class="l3d-head">
        <div class="section-num">โมเดล 3 มิติ</div>
        <h2 class="section-title">{cfg["title"]}</h2>
        <p class="section-lead">{cfg["lead"]}</p>
      </div>
      <div class="l3d-space"></div>
      <div class="l3d-tools">
        <div class="l3d-north" data-noi18n><svg viewBox="0 0 36 36" aria-hidden="true"><text x="18" y="8.5">N</text><path class="a" d="M18 11 22 21.5h-8z"/><path class="b" d="M18 32 14 21.5h8z"/></svg></div>
        <div class="l3d-hint">ลากเพื่อหมุนดูรอบแปลง</div>
        <button class="l3d-btn txt" type="button" data-act="dims" aria-pressed="false">{icon("dims")}<span>ขนาด</span></button>
        <button class="l3d-btn zoom" type="button" data-act="out">{icon("out")}<span class="l3d-sr">ย่อภาพ</span></button>
        <button class="l3d-btn zoom" type="button" data-act="in">{icon("in")}<span class="l3d-sr">ขยายภาพ</span></button>
        <button class="l3d-btn full" type="button" data-act="full">{icon("full").replace("<svg", '<svg class="o"')}{icon("close").replace("<svg", '<svg class="c"')}<span class="l3d-sr">เต็มจอ</span></button>
      </div>
      <div class="l3d-panel">
        <div class="l3d-tabs" role="tablist">
          {nl.join(tabs)}
        </div>
        <div class="l3d-caps">
          {nl.join(caps)}
        </div>
        <label class="l3d-sun">
          <span class="l3d-sun-k">{icon("sun")}<span>แสงแดดของวันนี้</span></span>
          <output class="l3d-clock" data-noi18n>09:00</output>
          <input class="l3d-range" type="range" min="6" max="19.5" step="0.0833" value="9">
        </label>
      </div>
      <p class="l3d-note">{cfg["note"]}</p>
    </div>
  </section>'''


def idea_figure(slug, i):
    """Rendered still for land-use idea i, with a button that opens the same idea in the model."""
    m = next((q for q in MODEL[slug]["modes"] if q.get("idea") == i), None)
    return f'''<div class="idea-shot"><img src="images/{slug}/idea-{m["k"]}.webp" alt="" loading="lazy" width="960" height="720" decoding="async">
          <button class="idea-go" type="button" data-l3d-go="{m["k"]}">{icon("full")}<span>ดูใน 3 มิติ</span></button></div>'''
