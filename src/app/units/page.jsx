@import "tailwindcss";

/* تعريف الوحدات والثيم الخاص بالمنصة */
@theme {
  /* ألوان مخصصة لسهولة التمييز البصري */
  --color-brand-primary: #1d4ed8;   /* أزرق داكن للعنوان */
  --color-brand-secondary: #059669; /* أخضر للنجاح والربح */
  --color-brand-accent: #f59e0b;    /* برتقالي للتنبيه */

  /* وحدات تباعد مخصصة (Spacings) */
  --spacing-safe: 2rem;
  --spacing-lesson-gap: 4rem;

  /* أحجام خطوط كبيرة جداً لتناسب الجميع */
  --font-size-lesson-title: 2.5rem;
  --font-size-lesson-body: 1.5rem;
  --font-size-quiz-option: 1.25rem;

  /* انحناءات الحواف لجعل الواجهة "ودودة" */
  --radius-lesson-card: 2rem;
}

/* إعدادات عامة للهيكل */
@layer base {
  html {
    /* الخط الافتراضي كبير لسهولة القراءة */
    font-size: 18px; 
    scroll-behavior: smooth;
  }

  body {
    @apply bg-slate-50 text-slate-900 leading-relaxed;
    font-family: system-ui, -apple-system, sans-serif;
  }

  /* تنسيق العناوين بشكل موحد كما في ملف الجهاز الهضمي[cite: 1] */
  h1, h2, h3 {
    @apply font-black text-slate-800;
  }
}

/* فئات مخصصة (Custom Utility Classes) */
@layer components {
  .lesson-container {
    @apply max-w-5xl mx-auto p-safe space-y-lesson-gap;
  }

  .btn-interactive {
    @apply px-8 py-4 rounded-full font-bold transition-all active:scale-95 shadow-lg;
  }
  
  /* تنسيق الاختبارات[cite: 1] */
  .quiz-card {
    @apply bg-white p-8 rounded-lesson-card border-2 border-slate-100 shadow-sm;
  }
}