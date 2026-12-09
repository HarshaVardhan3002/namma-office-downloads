(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Kannada text (English is in the page itself) ---------- */
  const KN = {
    "meta.title": "ನಮ್ಮ ಆಫೀಸ್: ಕನ್ನಡ ಸಹಿತ ಕಚೇರಿ ತಂತ್ರಾಂಶಗಳು",
    "meta.desc": "ವಿಂಡೋಸ್‌ಗಾಗಿ Namma Sheet, Namma Write, Namma Slides ಮತ್ತು Namma PDF, ಕನ್ನಡ ಟೈಪಿಂಗ್ ಸಹಿತ. 7 ದಿನ ಉಚಿತವಾಗಿ ಬಳಸಿ ನೋಡಿ.",
    "skip": "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ",
    "nav.programs": "ತಂತ್ರಾಂಶಗಳು",
    "nav.kannada": "ಕನ್ನಡ ಟೈಪಿಂಗ್",
    "nav.price": "ಬೆಲೆ",
    "nav.buy": "ಖರೀದಿಸುವುದು ಹೇಗೆ",
    "nav.faq": "ಪ್ರಶ್ನೆಗಳು",
    "nav.download": "ಡೌನ್‌ಲೋಡ್",
    "hero.title": "<span class=\"hl\">ಕನ್ನಡ</span> ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕಚೇರಿ ಕೆಲಸ.",
    "hero.lead": "ವಿಂಡೋಸ್‌ಗಾಗಿ ನಾಲ್ಕು ತಂತ್ರಾಂಶಗಳು. ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಇರುವ ಸ್ಪ್ರೆಡ್‌ಶೀಟ್, ಪತ್ರ, ಸ್ಲೈಡ್ ಮತ್ತು PDF ಫೈಲ್‌ಗಳನ್ನು ಇವು ತೆರೆಯುತ್ತವೆ. F11 ಒತ್ತಿ, ಬರಹದ ರೀತಿಯಲ್ಲೇ ಕನ್ನಡ ಟೈಪ್ ಮಾಡಿ.",
    "hero.cta": "ಉಚಿತ ಟ್ರಯಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    "hero.buy": "ಖರೀದಿಸುವುದು ಹೇಗೆ",
    "hero.fine": "ವಿಂಡೋಸ್ 10 ಮತ್ತು 11 (64-ಬಿಟ್). 7 ದಿನ ಉಚಿತ, ಕಾರ್ಡ್ ಬೇಕಿಲ್ಲ.",
    "stage.label": "ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ, ಕನ್ನಡ ನೋಡಿ",
    "stage.try": "ನೀವೇ ಪ್ರಯತ್ನಿಸಿ: ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ",
    "stage.placeholder": "ಪ್ರಯತ್ನಿಸಿ: namaskaara ಎಂದು ಟೈಪ್ ಮಾಡಿ",
    "stage.note": "ನಮ್ಮ ಆಫೀಸ್‌ನ ಎಲ್ಲಾ ತಂತ್ರಾಂಶಗಳಲ್ಲಿ F11 ಟೈಪಿಂಗ್ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
    "apps.title": "ನಾಲ್ಕು ತಂತ್ರಾಂಶಗಳು, ಒಂದೇ ಸೆಟಪ್",
    "apps.sub": "ಒಂದೇ ಡೌನ್‌ಲೋಡ್ ನಾಲ್ಕನ್ನೂ, ಜೊತೆಗೆ ನಮ್ಮ ಆಫೀಸ್ ಮುಖಪುಟ ವಿಂಡೋವನ್ನೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುತ್ತದೆ.",
    "apps.sheet": "ಲೆಕ್ಕಪತ್ರ, ಸ್ಟಾಕ್ ಪಟ್ಟಿ ಮತ್ತು ವರದಿಗಳು. ಸೂತ್ರಗಳು, ಚಾರ್ಟ್‌ಗಳು, ಫಿಲ್ಟರ್ ಮತ್ತು ವಿಂಗಡಣೆ ಸಹಿತ.",
    "apps.write": "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಪತ್ರ, ಸೂಚನೆ ಮತ್ತು ವರದಿಗಳು. ಕೋಷ್ಟಕ, ಚಿತ್ರ ಮತ್ತು ಪುಟ ಸಂಖ್ಯೆ ಸಹಿತ.",
    "apps.slides": "ಸಭೆ ಮತ್ತು ತರಬೇತಿಗಳಿಗೆ ಪ್ರೆಸೆಂಟೇಶನ್‌ಗಳು. ಥೀಮ್‌ಗಳು ಮತ್ತು ಪೂರ್ಣ ಪರದೆಯ ಸ್ಲೈಡ್ ಶೋ ಸಹಿತ.",
    "apps.pdf": "PDF ಫೈಲ್‌ಗಳನ್ನು ಓದಿ, ತುಂಬಿ ಮತ್ತು ಸಹಿ ಮಾಡಿ. ಪುಟಗಳನ್ನು ಜೋಡಿಸಿ, ವಿಭಜಿಸಿ, ತಿರುಗಿಸಿ. ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಪುಟಗಳಲ್ಲೂ ಪದಗಳನ್ನು ಹುಡುಕಿ.",
    "apps.opens": "ತೆರೆಯುತ್ತದೆ",
    "apps.new": "ಹೊಸದು",
    "home.title": "ನಿಮ್ಮ ಎಲ್ಲಾ ಫೈಲ್‌ಗಳಿಗೆ ಒಂದೇ ಮನೆ",
    "home.sub": "ನಮ್ಮ ಆಫೀಸ್ ವಿಂಡೋ ಯಾವುದೇ ತಂತ್ರಾಂಶವನ್ನು ಆರಂಭಿಸುತ್ತದೆ ಮತ್ತು ನೀವು ಕೊನೆಯದಾಗಿ ತೆರೆದ ಫೈಲ್‌ಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.",
    "home.1": "ಇತ್ತೀಚಿನ ಫೈಲ್‌ಗಳು, ಹೊಸದು ಮೊದಲು, ತೆರೆದ ಸಮಯದೊಂದಿಗೆ",
    "home.2": "ಫೈಲ್ ಅನ್ನು ವಿಂಡೋ ಮೇಲೆ ಎಳೆದು ಬಿಟ್ಟರೆ ಸರಿಯಾದ ತಂತ್ರಾಂಶದಲ್ಲಿ ತೆರೆಯುತ್ತದೆ",
    "home.3": "ಪ್ರತಿ ತಂತ್ರಾಂಶವೂ ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೆರೆಯುತ್ತದೆ",
    "home.4": "ತಂತ್ರಾಂಶವನ್ನು ಮುಚ್ಚಿದಾಗ ಅಪ್‌ಡೇಟ್‌ಗಳು ತಾವಾಗಿಯೇ ಇನ್‌ಸ್ಟಾಲ್ ಆಗುತ್ತವೆ",
    "home.figure": "ನಮ್ಮ ಆಫೀಸ್ ಮುಖಪುಟ ವಿಂಡೋ",
    "kn.title": "ನೀವು ಈಗಾಗಲೇ ಟೈಪ್ ಮಾಡುವ ರೀತಿಯಲ್ಲೇ ಕನ್ನಡ",
    "kn.sub": "ಯಾವುದೇ ತಂತ್ರಾಂಶದಲ್ಲಿ F11 ಒತ್ತಿ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದ ನಡುವೆ ಬದಲಾಯಿಸಿ.",
    "kn.1": "ಬರಹ ಶೈಲಿಯ ಫೋನೆಟಿಕ್ ಟೈಪಿಂಗ್, ಹಳೆಯ ಮತ್ತು ಹೊಸ ಕೀ ನಿಯಮಗಳೊಂದಿಗೆ",
    "kn.2": "ನುಡಿ ಮತ್ತು ಇನ್‌ಸ್ಕ್ರಿಪ್ಟ್ ಕೀಬೋರ್ಡ್‌ಗಳೂ ಇವೆ",
    "kn.3": "ಈಗಾಗಲೇ ಬರಹ ಅಥವಾ ನುಡಿ ಬಳಸುತ್ತೀರಾ? ಅವು ನೇರವಾಗಿ ನಮ್ಮ ತಂತ್ರಾಂಶಗಳಲ್ಲಿ ಟೈಪ್ ಮಾಡುತ್ತವೆ",
    "kn.4": "ಹಳೆಯ BRH ಮತ್ತು ನುಡಿ ಫಾಂಟ್‌ಗಳ ದಾಖಲೆಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಬೇಕಾದಾಗ ಅವನ್ನು ಯೂನಿಕೋಡ್‌ಗೆ ಬದಲಾಯಿಸುತ್ತದೆ",
    "kn.5": "ಕನ್ನಡ ಫಾಂಟ್‌ಗಳು ಸೇರಿವೆ, ಬೇರೇನೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಕಿಲ್ಲ",
    "kn.6": "ಕೀಬೋರ್ಡ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಯಾವುದೇ ಕೀಯನ್ನು ಬದಲಾಯಿಸಬಹುದು",
    "price.title": "ಒಂದೇ ಬೆಲೆ. ಜೀವನಪೂರ್ತಿ ನಿಮ್ಮದು.",
    "price.sub": "ವಾರ್ಷಿಕ ಶುಲ್ಕವಿಲ್ಲ, ಖಾತೆ ಬೇಕಿಲ್ಲ, ಕೆಲಸ ಮಾಡಲು ಇಂಟರ್ನೆಟ್ ಬೇಕಿಲ್ಲ.",
    "price.note": "ಖರೀದಿಸುವ ಮೊದಲು 7 ದಿನ ಎಲ್ಲಾ ತಂತ್ರಾಂಶಗಳೂ ಪೂರ್ಣವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
    "price.cta": "ಲೈಸೆನ್ಸ್ ಖರೀದಿಸಿ",
    "price.r.title": "ನಮ್ಮ ಆಫೀಸ್ ಲೈಸೆನ್ಸ್",
    "price.r.per": "1 ಕಂಪ್ಯೂಟರ್‌ಗೆ",
    "price.r.1": "Sheet, Write, Slides ಮತ್ತು PDF",
    "price.r.2": "ಎಲ್ಲಾ ಅಪ್‌ಡೇಟ್‌ಗಳು, ಜೀವನಪೂರ್ತಿ",
    "price.r.3": "ಇಮೇಲ್ ಮೂಲಕ ಸಹಾಯ",
    "price.r.4": "ವಾರ್ಷಿಕ ಶುಲ್ಕ",
    "price.r.inc": "ಸೇರಿದೆ",
    "price.r.once": "ಒಮ್ಮೆ ಮಾತ್ರ ಪಾವತಿ",
    "buy.title": "ಖರೀದಿಸುವುದು ಹೇಗೆ",
    "buy.sub": "ಮೂರು ಸಣ್ಣ ಹಂತಗಳು. ಪ್ರತಿ ಇಮೇಲ್‌ಗೂ ನಾವೇ ಉತ್ತರಿಸುತ್ತೇವೆ.",
    "buy.1.t": "ಉಚಿತ ಟ್ರಯಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ",
    "buy.1": "ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ 7 ದಿನ ಬಳಸಿ. ಎಲ್ಲವೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
    "buy.2.t": "ನಮಗೆ ಫಾರ್ಮ್ ಕಳುಹಿಸಿ",
    "buy.2": "ಯಾವುದೇ ನಮ್ಮ ಆಫೀಸ್ ತಂತ್ರಾಂಶದಲ್ಲಿ ಮೆನು ತೆರೆದು <b>Buy the full version</b> ಆಯ್ಕೆ ಮಾಡಿ. ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನ Machine ID ತುಂಬಿರುವ ಇಮೇಲ್ ತೆರೆಯುತ್ತದೆ. Send ಒತ್ತಿ.",
    "buy.3.t": "ನಿಮ್ಮ ಕೀ ಪಡೆಯಿರಿ",
    "buy.3": "ನಾವು ಪಾವತಿ ವಿವರಗಳನ್ನು, ನಂತರ ನಿಮ್ಮ ಲೈಸೆನ್ಸ್ ಕೀಯನ್ನು ಕಳುಹಿಸುತ್ತೇವೆ. ಅದನ್ನು <b>Enter licence key</b> ನಲ್ಲಿ ಅಂಟಿಸಿದರೆ ಮುಗಿಯಿತು.",
    "buy.ask": "ಮೊದಲು ಏನಾದರೂ ಕೇಳಬೇಕೇ? <a href=\"mailto:nammaoffice.ka@gmail.com?subject=Question%20about%20Namma%20Office\">nammaoffice.ka@gmail.com</a> ಗೆ ಬರೆಯಿರಿ.",
    "faq.title": "ಪ್ರಶ್ನೆಗಳು",
    "faq.1.q": "ವಿಂಡೋಸ್ \"Windows protected your PC\" ಎಂದು ತೋರಿಸುತ್ತದೆ. ಇದು ಸುರಕ್ಷಿತವೇ?",
    "faq.1.a": "ಹೌದು. ಹೆಚ್ಚು ಬಾರಿ ನೋಡಿರದ ಹೊಸ ತಂತ್ರಾಂಶಗಳಿಗೆ ವಿಂಡೋಸ್ ಹೀಗೆ ತೋರಿಸುತ್ತದೆ. <b>More info</b> ಒತ್ತಿ, ನಂತರ <b>Run anyway</b> ಒತ್ತಿ.",
    "faq.2.q": "7 ದಿನಗಳ ನಂತರ ಏನಾಗುತ್ತದೆ?",
    "faq.2.a": "ತಂತ್ರಾಂಶಗಳು ಲೈಸೆನ್ಸ್ ಕೀ ಕೇಳುತ್ತವೆ. ನಿಮ್ಮ ಫೈಲ್‌ಗಳು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲೇ ಇರುತ್ತವೆ, ಅವನ್ನು ಬೇರೆ ಯಾವುದೇ ತಂತ್ರಾಂಶದಲ್ಲಿ ತೆರೆಯಬಹುದು.",
    "faq.3.q": "ಹಳೆಯ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತದೆಯೇ?",
    "faq.3.a": "ಹೌದು. ವಿಂಡೋಸ್ 10 ಅಥವಾ 11 (64-ಬಿಟ್) ಮತ್ತು 4 GB ಮೆಮೊರಿ ಇರುವ ಹಳೆಯ ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲೂ ನಮ್ಮ ಆಫೀಸ್ ಬೇಗ ಆರಂಭವಾಗಿ ಸರಾಗವಾಗಿ ನಡೆಯುತ್ತದೆ.",
    "faq.4.q": "ಅಪ್‌ಡೇಟ್‌ಗಳು ಹೇಗೆ ಬರುತ್ತವೆ?",
    "faq.4.a": "ನಮ್ಮ ಆಫೀಸ್ ಕೆಲವು ಗಂಟೆಗಳಿಗೊಮ್ಮೆ ಹೊಸ ಆವೃತ್ತಿಗಾಗಿ ನೋಡುತ್ತದೆ, ಸದ್ದಿಲ್ಲದೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ನೀವು ತಂತ್ರಾಂಶವನ್ನು ಮುಚ್ಚಿದಾಗ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುತ್ತದೆ. Updates ವಿಂಡೋದಲ್ಲಿ ಇದನ್ನು ಆಫ್ ಮಾಡಬಹುದು.",
    "faq.5.q": "ಏನೋ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ. ಏನು ಮಾಡಲಿ?",
    "faq.5.a": "ಮೆನುವಿನಲ್ಲಿ <b>Report a problem</b> ಆಯ್ಕೆ ಮಾಡಿ. ಅದು ನಿಮ್ಮ ಡೆಸ್ಕ್‌ಟಾಪ್‌ನಲ್ಲಿ ಒಂದು ವರದಿ ಫೈಲ್ ಉಳಿಸಿ, ನಮಗೆ ಇಮೇಲ್ ತೆರೆಯುತ್ತದೆ. ಫೈಲ್ ಲಗತ್ತಿಸಿ Send ಒತ್ತಿ. ವರದಿಯಲ್ಲಿ ನಿಮ್ಮ ದಾಖಲೆಗಳ ಪಠ್ಯ ಎಂದಿಗೂ ಇರುವುದಿಲ್ಲ.",
    "faq.6.q": "ನಾನು ಹೊಸ ಕಂಪ್ಯೂಟರ್ ಖರೀದಿಸಿದ್ದೇನೆ.",
    "faq.6.a": "ಹೊಸ Machine ID ಜೊತೆ ನಮಗೆ ಬರೆಯಿರಿ, ನಿಮ್ಮ ಲೈಸೆನ್ಸ್ ಅನ್ನು ಹೊಸ ಕಂಪ್ಯೂಟರ್‌ಗೆ ವರ್ಗಾಯಿಸುತ್ತೇವೆ.",
    "foot.made": "ಕರ್ನಾಟಕದಲ್ಲಿ ತಯಾರಿಸಲಾಗಿದೆ",
    "foot.terms": "ಲೈಸೆನ್ಸ್ ನಿಯಮಗಳು (ಇಂಗ್ಲಿಷ್)",
    "foot.oss": "ಮುಕ್ತ ತಂತ್ರಾಂಶದ ಮೇಲೆ ನಿರ್ಮಿಸಲಾಗಿದೆ; ಇನ್‌ಸ್ಟಾಲ್ ಆದ ತಂತ್ರಾಂಶದ THIRD_PARTY ಫೋಲ್ಡರ್ ನೋಡಿ.",
    "nav.keyboard": "ನಮ್ಮ ಕೀಬೋರ್ಡ್",
    "kbp.free": "ಉಚಿತ",
    "kbp.title": "ಬೇರೆ ಎಲ್ಲಾ ತಂತ್ರಾಂಶಗಳಲ್ಲೂ ಕನ್ನಡ: ನಮ್ಮ ಕೀಬೋರ್ಡ್",
    "kbp.sub": "Word, Excel, ನಿಮ್ಮ ಬ್ರೌಸರ್ ಮತ್ತು ಇತರ ಎಲ್ಲಾ ವಿಂಡೋಸ್ ತಂತ್ರಾಂಶಗಳಿಗೂ ಇದೇ ಬರಹ ಮತ್ತು ನುಡಿ ಟೈಪಿಂಗ್. ಯೂನಿಕೋಡ್ ಅಥವಾ ಹಳೆಯ BRH, ನುಡಿ ಫಾಂಟ್‌ಗಳು. ವಿಂಡೋಸ್ 7 ರಿಂದ 11. ಎಲ್ಲರಿಗೂ ಉಚಿತ.",
    "kbp.cta": "ನಮ್ಮ ಕೀಬೋರ್ಡ್ ಪಡೆಯಿರಿ",
  };
  // A page's own text (keyboard.html sets it before this script runs).
  Object.assign(KN, window.NAMMA_KN || {});

  const html = document.documentElement;
  const metaDesc = $('meta[name="description"]');
  const EN = { title: document.title, desc: metaDesc.content, t: new Map(), p: new Map(), a: new Map() };
  $$("[data-t]").forEach((el) => EN.t.set(el, el.innerHTML));
  $$("[data-tp]").forEach((el) => EN.p.set(el, el.placeholder));
  $$("[data-ta]").forEach((el) => EN.a.set(el, el.getAttribute("aria-label")));

  function apply(lang) {
    const kn = lang === "kn";
    html.lang = kn ? "kn" : "en";
    document.title = kn ? KN["meta.title"] : EN.title;
    metaDesc.content = kn ? KN["meta.desc"] : EN.desc;
    EN.t.forEach((en, el) => { el.innerHTML = kn ? KN[el.dataset.t] ?? en : en; });
    EN.p.forEach((en, el) => { el.placeholder = kn ? KN[el.dataset.tp] ?? en : en; });
    EN.a.forEach((en, el) => el.setAttribute("aria-label", kn ? KN[el.dataset.ta] ?? en : en));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  function setLang(lang, animate) {
    try { localStorage.setItem("namma-lang", lang); } catch (_) { /* private mode */ }
    if (!animate || reduce) return apply(lang);
    const main = $("#main");
    main.classList.add("swap");
    setTimeout(() => { apply(lang); main.classList.remove("swap"); }, 180);
  }

  let start = new URLSearchParams(location.search).get("lang");
  if (start !== "kn" && start !== "en") {
    try { start = localStorage.getItem("namma-lang"); } catch (_) { start = null; }
  }
  if (start !== "kn" && start !== "en") {
    start = (navigator.languages || [navigator.language]).some((l) => /^kn\b/i.test(l || "")) ? "kn" : "en";
  }
  if (start === "kn") apply("kn");
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") !== "true") setLang(b.dataset.lang, true);
  }));

  /* ---------- Baraha-style phonetic typing (the same idea as F11 in the programs) ---------- */
  const VOWELS = [
    ["ai", "ಐ", "ೈ"], ["au", "ಔ", "ೌ"], ["aa", "ಆ", "ಾ"], ["ii", "ಈ", "ೀ"], ["ee", "ಈ", "ೀ"],
    ["uu", "ಊ", "ೂ"], ["oo", "ಊ", "ೂ"], ["Ru", "ಋ", "ೃ"], ["a", "ಅ", ""], ["A", "ಆ", "ಾ"],
    ["i", "ಇ", "ಿ"], ["I", "ಈ", "ೀ"], ["u", "ಉ", "ು"], ["U", "ಊ", "ೂ"], ["e", "ಎ", "ೆ"],
    ["E", "ಏ", "ೇ"], ["o", "ಒ", "ೊ"], ["O", "ಓ", "ೋ"],
  ];
  const CONS = [
    ["ksh", "ಕ್ಷ"], ["Ksh", "ಕ್ಷ"], ["kSh", "ಕ್ಷ"], ["x", "ಕ್ಷ"], ["X", "ಕ್ಷ"],
    ["kh", "ಖ"], ["gh", "ಘ"], ["Ch", "ಛ"], ["ch", "ಚ"], ["jh", "ಝ"], ["Th", "ಠ"], ["Dh", "ಢ"],
    ["th", "ಥ"], ["dh", "ಧ"], ["ph", "ಫ"], ["bh", "ಭ"], ["Sh", "ಷ"], ["sh", "ಶ"], ["~g", "ಙ"],
    ["~j", "ಞ"], ["k", "ಕ"], ["g", "ಗ"], ["c", "ಚ"], ["j", "ಜ"], ["T", "ಟ"], ["D", "ಡ"],
    ["N", "ಣ"], ["t", "ತ"], ["d", "ದ"], ["n", "ನ"], ["p", "ಪ"], ["f", "ಫ"], ["b", "ಬ"],
    ["m", "ಮ"], ["y", "ಯ"], ["r", "ರ"], ["l", "ಲ"], ["v", "ವ"], ["w", "ವ"], ["s", "ಸ"],
    ["h", "ಹ"], ["L", "ಳ"],
  ];
  const VIRAMA = "್";
  const at = (s, i, list) => list.find(([k]) => s.startsWith(k, i));

  function toKannada(s) {
    let out = "", i = 0, open = false; // open: last letter is a consonant still waiting for its vowel
    while (i < s.length) {
      const c = at(s, i, CONS);
      if (c) { if (open) out += VIRAMA; out += c[1]; open = true; i += c[0].length; continue; }
      const v = at(s, i, VOWELS);
      if (v) { out += open ? v[2] : v[1]; open = false; i += v[0].length; continue; }
      if (open) { out += VIRAMA; open = false; }
      const ch = s[i++];
      out += ch === "M" ? "ಂ" : ch === "H" ? "ಃ" : ch;
    }
    return open ? out + VIRAMA : out;
  }
  window.NammaKannada = { toKannada };

  const keys = $("#keys"), out = $("#out"), gloss = $("#gloss"), input = $("#try"), stage = $("#stage");
  if (stage) {

    function show(latin, pressed) {
      keys.replaceChildren(...[...latin].map((ch, n) => {
        const k = document.createElement("kbd");
        k.className = "cap" + (pressed && n === latin.length - 1 ? " down" : "");
        k.textContent = ch === " " ? "␣" : ch;
        return k;
      }));
      const kn = toKannada(latin);
      out.textContent = kn;
      const len = [...kn].length;
      out.style.setProperty("--fs", len > 14 ? "54px" : len > 9 ? "76px" : len > 6 ? "100px" : "124px");
    }

    const WORDS = [
      ["namma", "our"], ["kannaDa", "Kannada"], ["patra", "letter"], ["lekka", "accounts"],
      ["sahakaara", "co-operative"], ["beMgaLUru", "Bengaluru"], ["dhanyavaada", "thank you"],
    ];
    let demo = !reduce, visible = true, timer = 0, w = 0, n = 0, phase = "type";

    function tick() {
      clearTimeout(timer);
      if (!demo) return;
      if (!visible || document.hidden) { timer = setTimeout(tick, 600); return; }
      const [word, meaning] = WORDS[w];
      if (phase === "type") {
        n++;
        show(word.slice(0, n), true);
        gloss.textContent = n === word.length ? "= " + meaning : " ";
        if (n === word.length) { phase = "hold"; timer = setTimeout(tick, 1700); }
        else timer = setTimeout(tick, 150 + Math.random() * 70);
      } else if (phase === "hold") {
        phase = "erase"; tick();
      } else {
        n--;
        show(word.slice(0, n), false);
        gloss.textContent = " ";
        if (n === 0) { phase = "type"; w = (w + 1) % WORDS.length; timer = setTimeout(tick, 380); }
        else timer = setTimeout(tick, 45);
      }
    }

    if (reduce) { show("namma", false); gloss.textContent = "= our"; }
    else { show("", false); timer = setTimeout(tick, 1100); }

    input.addEventListener("input", () => {
      demo = false; clearTimeout(timer);
      out.setAttribute("aria-live", "polite");
      show(input.value, false);
      gloss.textContent = " ";
    });
    input.addEventListener("blur", () => {
      if (input.value || reduce) return;
      out.removeAttribute("aria-live");
      demo = true; w = 0; n = 0; phase = "type";
      show("", false);
      timer = setTimeout(tick, 900);
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
    }
  }

  /* ---------- Scroll reveals and the header line ---------- */
  const top = $("#top");
  const onScroll = () => top.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const reveal = $$(".rv");
  if (!("IntersectionObserver" in window) || reduce) {
    reveal.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    reveal.forEach((el) => io.observe(el));
  }
})();
