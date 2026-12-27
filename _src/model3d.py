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


TITLE = "หมุนดูที่ดิน <em>ได้ทั้งแปลง</em>"
LEAD = "อาคาร ต้นไม้ และถนนวางตามตำแหน่งจริง เลื่อนเวลาเพื่อดูแดดและเงาของแต่ละช่วงวัน"
NOTE = {  # by the source of the outline (see _src/land/<slug>.json)
    "landsmaps": "ขอบเขตแปลงตามข้อมูลของกรมที่ดิน ความสูงของอาคารและต้นไม้ประเมินจากภาพถ่าย ส่วนแบบที่มีป้ายภาพแนวคิดยังไม่มีอยู่จริงบนที่ดิน",
    "approx": "ขอบเขตแปลงเป็นแนวโดยประมาณจากภาพถ่าย ไม่ใช่ผลรังวัดของกรมที่ดิน ความสูงของอาคารและต้นไม้ประเมินจากภาพถ่าย ส่วนแบบที่มีป้ายภาพแนวคิดยังไม่มีอยู่จริงบนที่ดิน",
}

# labels: ((x, y), height, text) in plan metres (east, north); "uv" = Salaya's frame
MODEL = {
    "salaya": {
        "uv": _uv,
        "note": "ขอบเขตแปลงตามข้อมูลของกรมที่ดิน ความสูงของอาคารและต้นไม้ประเมินจากภาพถ่าย ส่วนแบบบ้านและฟาร์มเป็นภาพแนวคิด ยังไม่มีอยู่จริงบนที่ดิน",
        "modes": [
            dict(k="now", tab="ตอนนี้", t="สภาพที่ดินจริง", d="ถมแล้ว มีรั้วรอบ มีโรงเรือนและอาคารเดิมกลางแปลง ด้านหน้ามีต้นไม้ใหญ่และป้อมยาม"),
            dict(k="family", tab="บ้านครอบครัว", idea=0, labels=[((72, 60), 9, "บ้านหลัก · ที่จอดรถ"), ((112, 18), 2, "สวน · สระว่ายน้ำ"), ((144, 66), 8, "บ้านพักญาติ")]),
            dict(k="farm", tab="ฟาร์มเกษตร", idea=1, labels=[((22, 70), 9, "จุดขาย · ลานจอด"), ((84, 48), 5, "โรงเรือน · แปลงปลูก")]),
            dict(k="holiday", tab="บ้านตากอากาศ", idea=2, labels=[((26, 40), 9, "ทางเข้า · สวนหน้าบ้าน"), ((76, 46), 12, "ตัวบ้าน"), ((160, 52), 5, "สวนผลไม้")]),
        ],
        "roads": [((207, 183), "ทางหลวง 4006")],
    },
    "farm1": {
        "modes": [
            dict(k="now", tab="ตอนนี้", t="สภาพฟาร์มจริง", d="โรงเรือน 14 โรงเรียงสองข้างถนนกลางฟาร์ม ด้านหน้าติดถนนมีโรงฟักไข่ สำนักงาน และโกดังอาหาร"),
            dict(k="renewed", tab="ฟาร์มโฉมใหม่", idea=0, labels=[((50, 45), 9, "สำนักงาน · โรงฟัก"), ((72, 112), 7, "โรงเรือนเลี้ยง")]),
            dict(k="town", tab="บ้านและร้านค้า", idea=1, labels=[((67.6, 31.4), 13, "อาคารด้านหน้า"), ((70, 134), 10, "พื้นที่พัฒนา")]),
        ],
        "roads": [((70, 4), "ถนนหน้าฟาร์ม")],
    },
    "farm3": {
        "modes": [
            dict(k="now", tab="ตอนนี้", t="สภาพฟาร์มจริง", d="โรงเรือนยาว 12 โรงเรียงเป็นสองแถว มีถนนคอนกรีตกลางฟาร์ม โกดังอาหารและบ้านพักอยู่ด้านหน้า"),
            dict(k="renewed", tab="ฟาร์มโฉมใหม่", idea=0, labels=[((20.6, 43.8), 10, "สำนักงาน · โกดังอาหาร"), ((140, 108), 9, "โรงเรือนเลี้ยง")]),
            dict(k="complete", tab="ฟาร์มครบวงจร", idea=1, labels=[((59, 160), 16, "ส่วนบริการ"), ((140, 108), 9, "โรงเรือนเลี้ยง"), ((224.6, 52.4), 8, "พื้นที่ขยาย")]),
        ],
        "roads": [((4, 63), "ถนนหน้าฟาร์ม")],
    },
    "kanchanaburi": {
        "dims": 0.2,
        "modes": [
            dict(k="now", tab="ตอนนี้", t="สภาพที่ดินจริง", d="บ้านพัก 10 หลังเรียงโค้งรอบสวนกลาง มีบ้านหลังใหญ่ บ่อบัว และลานโล่งด้านทิศเหนือ"),
            dict(k="lodge", tab="ที่พัก", idea=0, labels=[((28, 48), 8, "บ้านพักเดิม · สวนกลางบ่อ"), ((73, 152), 9, "ลานกิจกรรม · สวน")]),
            dict(k="retreat", tab="บ้านตากอากาศ", idea=1, labels=[((33.6, 24), 11, "บ้านพัก · ที่จอดรถ"), ((52, 104), 7, "สวน · บ่อน้ำ")]),
            dict(k="mixed", tab="สวนผสม", idea=2, labels=[((18, 16), 9, "บ้านสวน"), ((72, 166), 7, "สวนผลไม้ · แปลงผัก")]),
        ],
        "roads": [((74, 55), "ถนนคอนกรีต")],
    },
    "phetchabun": {
        "modes": [
            dict(k="now", tab="ตอนนี้", t="สภาพที่ดินจริง", d="สวนมะม่วงราว 60 ไร่ สวนยูคาลิปตัสราว 50 ไร่ มีทางเดินรถกลางสวน บ่อน้ำ และแปลงโล่งกลางที่ดิน"),
            dict(k="orchard", tab="สวนผลไม้", idea=0, labels=[((58, 236), 20, "ลานรับซื้อ · โรงเก็บ"), ((330, 290), 14, "สวนผลไม้ · แปลงปลูก")]),
            dict(k="farmstay", tab="ฟาร์มสเตย์", idea=1, labels=[((50, 322), 20, "ร้านอาหาร · ลานจอด"), ((222, 243), 14, "บ้านพักกลางสวน"), ((500, 280), 14, "สวนเกษตร")]),
            dict(k="hub", tab="ศูนย์เกษตร", idea=2, labels=[((96, 290), 22, "คัดบรรจุ · โกดังผลผลิต"), ((470, 240), 14, "แปลงเกษตร")]),
        ],
        "roads": [((-16, 268), "ทางหลวงหมายเลข 2275")],
    },
}


def has(slug):
    return slug in MODEL


def _label(mode, x, y, h, inner, cls=""):
    return f'<div class="l3d-lb {cls}" data-at="{x:.1f},{y:.1f},{h}" data-mode="{mode}"><div class="l3d-pin">{inner}</div></div>'


def _labels(slug, cfg):
    d = landplan.load(slug)
    o, n, out = d["outline"], len(d["outline"]), []
    longest, approx = max(s["len"] for s in d["sides"]), d["source"] != "landsmaps"
    for s in d["sides"]:
        if not (s["front"] or s["len"] >= cfg.get("dims", 0.3) * longest):
            continue
        pts = [o[i] for i in s["edges"]] + [o[(s["edges"][-1] + 1) % n]]
        (mx, my), _ = landplan.polyline_mid(pts)
        val = f'{ni(landplan.num(s["len"], approx, 0 if approx else 1))}<div class="u">ม.</div>'
        out.append(_label("now dim" if s["front"] else "dim", mx, my, 2.4, (th("หน้ากว้าง") if s["front"] else "") + val, "gold"))
    for (x, y), t in cfg["roads"]:
        out.append(_label("all", x, y, 1, th(t), "road"))
    for m in cfg["modes"]:
        for (u, v), h, t in m.get("labels", []):
            out.append(_label(m["k"], *(cfg["uv"](u, v) if "uv" in cfg else (u, v)), h, th(t)))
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
    note = cfg.get("note") or NOTE[landplan.load(slug)["source"]]
    tabs, caps = [], []
    for i, m in enumerate(cfg["modes"]):
        on = " on" if i == 0 else ""
        idea = ideas[m["idea"]] if "idea" in m else None
        tabs.append(f'<button class="l3d-tab{on}" type="button" role="tab" aria-selected="{"true" if on else "false"}" data-mode="{m["k"]}">{m["tab"]}</button>')
        tag = '<div class="l3d-tag">ภาพแนวคิด</div>' if idea else ""
        caps.append(f'<div class="l3d-cap{on}" data-mode="{m["k"]}"><div class="l3d-cap-h"><h3 class="l3d-cap-t">{idea["t"] if idea else m["t"]}</h3>{tag}</div><p class="l3d-cap-d">{idea["d"] if idea else m["d"]}</p></div>')
    nl = "\n          "
    return f'''  <section class="l3d" id="sec-model" data-l3d="{slug}" data-ver="{ver}">
    <div class="l3d-view" tabindex="0" role="group" aria-labelledby="l3d-h">
      <picture><source media="(min-width:860px)" srcset="/images/{slug}/model-wide.webp"><img class="l3d-poster" src="images/{slug}/model-tall.webp" alt="โมเดล 3 มิติของที่ดินพร้อมอาคาร ต้นไม้ และถนนรอบแปลง" loading="lazy" width="780" height="1500" decoding="async"></picture>
      <div class="l3d-labels" aria-hidden="true">
{_labels(slug, cfg)}
      </div>
    </div>
    <div class="l3d-ui">
      <div class="l3d-head">
        <div class="section-num">โมเดล 3 มิติ</div>
        <h2 class="section-title" id="l3d-h">{TITLE}</h2>
        <p class="section-lead">{LEAD}</p>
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
      <p class="l3d-note">{note}</p>
    </div>
  </section>'''


def idea_figure(slug, i):
    """Rendered still for land-use idea i, with a button that opens the same idea in the model."""
    m = next((q for q in MODEL[slug]["modes"] if q.get("idea") == i), None)
    return f'''<div class="idea-shot"><img src="images/{slug}/idea-{m["k"]}.webp" alt="" loading="lazy" width="960" height="720" decoding="async">
          <button class="idea-go" type="button" data-l3d-go="{m["k"]}">{icon("full")}<span>ดูใน 3 มิติ</span></button></div>'''


# ───────────────────────────── front page: the five plots on one table ─────────────────────────────
# tab, rai, name, place, area, papers, price attribute, price text, unit, full price (millions)
PLOTS = {
    "phetchabun": ("เพชรบูรณ์", "110", "ที่ดิน 110 ไร่ ติดถนน 2275", "เพชรบูรณ์ · บึงสามพัน · กันจุ", "110-1-59 ไร่", "โฉนด ×3", 700000, "฿700K", "/ ไร่", 77278250),
    "salaya": ("ศาลายา", "10", "ที่ดิน 10 ไร่ ติดถนน 4006", "นครปฐม · พุทธมณฑล · ศาลายา", "10-2-16 ไร่", "โฉนด", 35000000, "฿35M", "/ ไร่", 368900000),
    "kanchanaburi": ("กาญจนบุรี", "9", "ที่ดิน 9 ไร่ เดิมเป็นรีสอร์ท", "กาญจนบุรี · ท่าม่วง · หนองขาว", "9-0-36 ไร่", "น.ส. 3 ก. ×3", 2900000, "฿2.9M", "/ ไร่", 26361000),
    "farm1": ("ฟาร์ม 1", "8", "ฟาร์มไก่ดำ ฟาร์ม 1", "กาญจนบุรี · เมือง · ท่ามะขาม", "8-2-21.2 ไร่", "โฉนด ×5", 89000000, "฿89M", "เหมา", 89000000),
    "farm3": ("ฟาร์ม 3", "31", "ฟาร์มไก่ไทย ฟาร์ม 3", "กาญจนบุรี · เมือง · ปากแพรก", "31-2-50 ไร่", "น.ส. 3 ข.", 89000000, "฿89M", "เหมา", 89000000),
}


def _name(p):
    return f'<div class="plist-name"><b>{p[2]}</b><span>{p[3]}</span></div>'


def _cell(k, v):
    return f'<div class="plist-cell"><small>{k}</small><span>{v}</span></div>'


def _price(p):
    return f'<div class="plist-cell plist-price"><small>ราคา</small><span><span data-noi18n data-thb-card="{p[6]}">{p[7]}</span> <em>{p[8]}</em></span></div>'


def render_home(ver):
    tabs = ['<button class="l3d-tab on" type="button" role="tab" aria-selected="true" data-mode="all">ทั้งหมด</button>']
    caps = ['<div class="l3d-cap on" data-mode="all"><h3 class="l3d-cap-t">รวมกว่า 170 ไร่ ใน 3 จังหวัด</h3><p class="l3d-cap-d">ตั้งแต่ฟาร์ม 8 ไร่ในเมืองกาญจนบุรี ไปจนถึงสวน 110 ไร่ที่เพชรบูรณ์</p></div>']
    labels = [f'<div class="l3d-lb quiet" data-at="0,0,0" data-slab="pitch" data-mode="all"><div class="l3d-pin">{th("สนามฟุตบอล")}</div></div>']
    for k, p in PLOTS.items():
        tabs.append(f'<button class="l3d-tab" type="button" role="tab" aria-selected="false" data-mode="{k}">{p[0]}</button>')
        caps.append(f'<div class="l3d-cap" data-mode="{k}">{_name(p)}<div class="l3d-facts">{_cell("เนื้อที่", p[4])}{_price(p)}</div><a class="btn btn-primary l3d-cta" href="/{k}/"><span>ดูรายละเอียดเต็ม</span><span class="arr" data-noi18n>→</span></a></div>')
        labels.append(f'<div class="l3d-lb gold" data-at="0,0,0" data-slab="{k}" data-mode="all"><div class="l3d-pin">{th(p[0])}{ni(p[1])}<div class="u">ไร่</div></div></div>')
    nl = "\n          "
    return f'''  <section class="l3d l3d-home" id="sec-model" data-l3d="home" data-ver="{ver}">
    <div class="l3d-view" tabindex="0" role="group" aria-labelledby="l3d-h">
      <picture><source media="(min-width:860px)" srcset="/images/home/model-wide.webp"><img class="l3d-poster" src="images/home/model-tall.webp" alt="โมเดล 3 มิติของที่ดินทั้ง 5 แปลงบนโต๊ะเดียวกัน" loading="lazy" width="780" height="1500" decoding="async"></picture>
      <div class="l3d-labels" aria-hidden="true">
        {(chr(10) + "        ").join(labels)}
      </div>
    </div>
    <div class="l3d-ui">
      <div class="l3d-head">
        <div class="section-num">โมเดล 3 มิติ</div>
        <h2 class="section-title" id="l3d-h">เทียบขนาดจริง <em>ครบทั้ง 5 แปลง</em></h2>
        <p class="section-lead">ทุกแปลงย่อด้วยมาตราส่วนเดียวกัน หนึ่งช่องบนโต๊ะยาว 100 เมตร แตะแปลงที่สนใจเพื่อดูใกล้ขึ้น</p>
      </div>
      <div class="l3d-space"></div>
      <div class="l3d-tools">
        <div class="l3d-north" data-noi18n><svg viewBox="0 0 36 36" aria-hidden="true"><text x="18" y="8.5">N</text><path class="a" d="M18 11 22 21.5h-8z"/><path class="b" d="M18 32 14 21.5h8z"/></svg></div>
        <div class="l3d-hint">ลากเพื่อหมุน แตะแปลงเพื่อดูใกล้</div>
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
      </div>
      <p class="l3d-note">รูปแปลงย่อจากแนวเขตจริง แนวเขตของกาญจนบุรีและฟาร์ม 3 เป็นค่าประมาณจากภาพถ่าย ความสูงของอาคารและต้นไม้ประเมินจากภาพถ่าย</p>
    </div>
  </section>'''


def _shape(slug, k=0.105):
    """The plot's outline as a small drawing, all five at the same scale (k = px per metre)."""
    o = landplan.load(slug)["outline"]
    x0, x1, y0, y1 = min(p[0] for p in o), max(p[0] for p in o), min(p[1] for p in o), max(p[1] for p in o)
    pts = " ".join(f"{(x - x0) * k + 1:.1f},{(y1 - y) * k + 1:.1f}" for x, y in o)
    w, h = (x1 - x0) * k + 2, (y1 - y0) * k + 2
    return f'<div class="plist-shape" aria-hidden="true" data-noi18n><svg width="{w:.1f}" height="{h:.1f}" viewBox="0 0 {w:.1f} {h:.1f}"><polygon points="{pts}"/></svg></div>'


def render_compare():
    """The five plots in one table on the front page."""
    rows = []
    for k, p in PLOTS.items():
        total = f'<div class="plist-cell plist-price"><small>ราคารวม</small><span data-noi18n data-thb-card="{p[9]}">฿{p[9] / 1e6:.3g}M</span></div>'
        rows.append(f'''        <a class="plist-row" href="/{k}/">
          {_shape(k)}
          {_name(p)}
          {_cell("เนื้อที่", p[4])}
          {_cell("เอกสาร", p[5])}
          {_price(p)}
          {total}
        </a>''')
    return '''  <section class="plist plist-home" id="sec-compare">
    <div class="container">
      <div class="section-head reveal">
        <div><div class="section-num">ที่ดินทั้งหมด</div></div>
        <div>
          <h2 class="section-title">สรุป <em>5 แปลง</em></h2>
          <p class="section-lead">ข้อมูลหลักของแต่ละแปลง กดชื่อแปลงเพื่อดูรายละเอียด รูป ทำเล และเอกสารสิทธิ์</p>
        </div>
      </div>

      <div class="plist-table reveal">
''' + "\n".join(rows) + '''
      </div>
    </div>
  </section>'''
