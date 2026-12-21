#!/usr/bin/env python3
"""Build CHM3101 final-exam bank: validate, enrich (topic/Arabic/glossary), emit JSON."""
import json, re, sys, collections, hashlib
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "data"))
from bank import Q, PROBLEMS

ROOT = Path(__file__).resolve().parent.parent
TOPICS = [
 ("AAS sources & lamps", r"hollow cathode|electrodeless|EDL|HCL|deuterium|chopper|sputtering|lamp", "مصادر AAS والمصابيح", "مصدر الخط العنصري (HCL/EDL) يعطي خطوط العنصر نفسه؛ التيار الزائد يوسّع الخط ويسبب امتصاصًا ذاتيًا، ومصباح الديوتيريوم يصحح الخلفية العريضة."),
 ("Atomization & furnaces", r"graphite furnace|GFAAS|flame|burner|nebulizer|hydride|cold vapor|mercury|viscous|fuel-to-oxidant|atomization", "التذرية والفرن", "اختيار التذرية حسب العنصر والتركيز: اللهب للروتيني، الفرن الجرافيتي للأثر، الهيدريد للعناصر المكوّنة للهيدريد، والبخار البارد للزئبق العنصري."),
 ("Interferences", r"interference|matrix|background|overlap|scattering|refractory|carryover|recovery", "التداخلات", "التداخل الطيفي من خطوط/خلفية متداخلة، والكيميائي من مركبات ثابتة تقاوم التذرية؛ العلاج بخط بديل أو تصحيح خلفية أو إضافة قياسية أو إخفاء/فصل."),
 ("Calibration & calculations", r"absorbance|calibration|concentration|diluted|slope|blank|LOD|standard addition|counts|ppm|Beer's|linear range|fluorescence intensity of 75|emission intensity of 320", "المعايرة والحسابات", "استخدم العلاقة الخطية بعد طرح البلانك، واضرب في عامل التخفيف، ولا تستقرئ خارج المدى الخطي المُتحقق منه."),
 ("ICP / plasma AES", r"ICP|plasma|argon|axial|radial|MIP|LIBS|LIPS|laser|nebulizer gas|dissolved solids|salt|torch|multielement|emission", "بلازما ICP والانبعاث", "بلازما الأرجون 6000–10000K تذرّي وتثير وتؤيّن؛ المحوري أطول مسارًا وأحسّ، والشعاعي أتحمل للأملاح والمصفوفات المعقدة."),
 ("AFS fluorescence", r"fluorescence|AFS|quenching|Stokes|resonance", "الفلورة الذرية AFS", "AFS يقيس انبعاثًا بعد إثارة ضوئية انتقائية؛ الامتصاص الذاتي والإخماد التصادمي يكسران الخطية عند التركيز العالي أو الغازات الغريبة."),
 ("IR / FTIR", r"IR|FTIR|vibrational|dipole|fingerprint|interferogram|Golay|stretching|hydrogen bonding|modes|DOF|degrees of freedom", "الأشعة تحت الحمراء FTIR", "امتصاص IR يحتاج تغيّر عزم ثنائي القطب أثناء الاهتزاز؛ درجات الاهتزاز 3N−6 لغير الخطي و3N−5 للخطي، وFTIR يقيس كل الأطوال معًا بالإنترفيروميتر."),
]
GLOSSARY = {
 "spectral interference":"تداخل طيفي","hollow cathode lamp":"مصباح الكاثود المجوف","electrodeless discharge":"تفريغ بلا أقطاب",
 "graphite furnace":"فرن جرافيتي","hydride generation":"توليد الهيدريد","cold vapor":"بخار بارد","nebulizer":"مرذاذ",
 "background correction":"تصحيح الخلفية","standard addition":"الإضافة القياسية","absorbance":"الامتصاصية",
 "plasma":"بلازما","axial":"محوري","radial":"شعاعي","fluorescence":"فلورة","quenching":"إخماد",
 "self-absorption":"امتصاص ذاتي","dipole moment":"عزم ثنائي القطب","fingerprint region":"منطقة البصمة",
 "interferogram":"إنترفيروجرام","vibrational modes":"أنماط الاهتزاز","matrix effect":"تأثير المصفوفة",
 "detection limit":"حد الكشف","atomization":"تذرية","sputtering":"قذف/تناثر كاثودي","monochromator":"موحّد اللون",
}
def topic(q, exp):
    t = (q + " " + exp).lower()
    for name, pat, ar, ar_exp in TOPICS:
        if re.search(pat, t, re.I): return name, ar, ar_exp
    return "General spectroscopy", "طيف عام", "ارجع لمبدأ القياس: ماذا يُمتص أو يُنبعث، وما مصدر الإثارة، وما التداخل المحتمل."

def main():
    errors, seen, items = [], {}, []
    for i, (cat, src, q, opts, ans, exp) in enumerate(Q):
        if not (2 <= len(opts) <= 5): errors.append(f"{src}: {len(opts)} options")
        if not (0 <= ans < len(opts)): errors.append(f"{src}: answer index {ans}")
        if len(set(o.strip().lower() for o in opts)) != len(opts): errors.append(f"{src}: duplicate options")
        key = re.sub(r"\W+", " ", q.lower()).strip()
        if key in seen: seen[key].append(src)
        else: seen[key] = [src]
        name, ar_name, ar_exp = topic(q, exp)
        gl = {k: v for k, v in GLOSSARY.items() if k in (q + " " + " ".join(opts)).lower()}
        items.append({
            "id": f"q{i+1:03d}", "category": cat, "source": src, "topic": name, "topicAr": ar_name,
            "question": q,
            "options": [{"id": f"o{j}", "text": o} for j, o in enumerate(opts)],
            "correctId": f"o{ans}", "explanationEn": exp,
            "explanationAr": ar_exp + f" لذلك الإجابة الصحيحة: «{opts[ans]}».",
            "glossary": gl,
        })
    dupes = {k: v for k, v in seen.items() if len(v) > 1}
    cats = collections.Counter(x["category"] for x in items)
    topics = collections.Counter(x["topic"] for x in items)
    audit = {"total": len(items), "categories": dict(cats), "topics": dict(topics),
             "duplicate_stems": dupes, "errors": errors, "problems": len(PROBLEMS),
             "sha256": hashlib.sha256(json.dumps(items, ensure_ascii=False, sort_keys=True).encode()).hexdigest()}
    (ROOT / "questions.json").write_text(json.dumps({"questions": items, "problems": PROBLEMS, "audit": audit}, ensure_ascii=False, indent=1), encoding="utf-8")
    (ROOT / "audit.json").write_text(json.dumps(audit, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(audit, ensure_ascii=False, indent=1))
    if errors: sys.exit(1)
if __name__ == "__main__": main()
