// nm-board-metrics.js — أرقام لوحة الرسم المشتركة بين لوحة التحكم (وضع الرسم) وشاشة NOC.
// سبب وجود الملف: كانت كل شاشة تكتب الأرقام بنفسها (عرض البطاقة 320 مقابل 330 · نقطة ارتكاز
// الخطوط 160/17 مقابل 165/20 · هوامش وحدود تكبير مختلفة) فاختلف شكل التخطيط الواحد بين شاشة
// التعديل وشاشة العرض. الرقم الآن مكتوب مرة واحدة هنا ويُحمَّل في الصفحتين قبل سكربت اللوحة.
(function () {
  'use strict';

  const METRICS = Object.freeze({
    CANVAS_W: 2800,      // عرض لوحة الرسم (px) — نفس إحداثيات pos_x المحفوظة
    CANVAS_H: 1450,      // ارتفاع لوحة الرسم (px)
    LOC_W: 320,          // عرض بطاقة الموقع — نقطة ارتكاز الخطوط أفقيًا = LOC_W / 2
    LOC_HEAD_H: 17,      // منتصف ترويسة البطاقة تقريبًا — نقطة ارتكاز الخطوط رأسيًا
    CARD_W: 210,         // عرض بطاقة جهاز مستقلة (وضع الرسم)
    CARD_H: 74,          // ارتفاع بطاقة جهاز مستقلة
    FIT_PADDING: 100,    // هامش «ملاءمة الشاشة» حول الرسم
    BOARD_EDGE_PAD: 240, // هامش اللوحة حول البطاقات عند التوسّع (يمين/يسار/أسفل)
    ZOOM_MIN: 0.35,
    ZOOM_MAX: 1.8,
    FIT_MAX: 1.0,        // «ملاءمة الشاشة» لا تتجاوز 100%
  });
  window.NM_BOARD = METRICS;

  // التمرير إلى نقطة على اللوحة مع مراعاة اختلاف RTL بين المتصفحات:
  // Chromium/WebKit يعطيان scrollLeft سالبًا (0 = الحافة اليمنى)، وفايرفوكس موجبًا.
  window.nmBoardScrollTo = function (wrap, x, y) {
    if (!wrap) return;
    const maxX = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
    const maxY = Math.max(0, wrap.scrollHeight - wrap.clientHeight);
    const tx = Math.max(0, Math.min(maxX, x));
    const ty = Math.max(0, Math.min(maxY, y));
    wrap.scrollTop = ty;
    wrap.scrollLeft = -tx;
    if (tx > 4 && wrap.scrollLeft > -4) wrap.scrollLeft = tx;
  };

  // مركز صندوق المحتوى كما يظهر بعد transform: scale(s) مع transform-origin: 100% 0.
  // يُرجع المسافة الأفقية من الحافة اليمنى (هي مدخل nmBoardScrollTo في RTL) ومركز Y.
  // ملاحظة: التحجيم لا يغيّر أبعاد التمرير، لذلك لا يصح استخدام إحداثيات x بعد التحجيم
  // مباشرة؛ الصحيح هو المسافة من الحافة اليمنى (أصل التحويل) مضروبة في المقياس.
  window.nmBoardContentCenter = function (box, scale, canvasW) {
    const s = Number(scale) || 1;
    const dMin = (canvasW - box.maxX) * s;
    const dMax = (canvasW - box.minX) * s;
    return {
      fromRight: (dMin + dMax) / 2,
      y: ((box.minY + box.maxY) / 2) * s,
    };
  };
})();
