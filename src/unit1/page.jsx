// app/lesson1/page.js
export default function LessonOne() {
  return (
    <div className="lesson-container text-right" dir="rtl">
      
      {/* 1. بطاقة هدف الدرس - مستوحاة من منهجية الملف المرفق */}
      <header className="bg-brand-primary text-white p-8 rounded-lesson-card shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-white text-brand-primary w-12 h-12 rounded-full flex items-center justify-center font-black text-2xl">1</span>
          <h1 className="text-4xl font-black">البداية: ما هو الإكسيل؟</h1>
        </div>
        <p className="text-2xl font-medium opacity-90 border-t border-blue-400 pt-4">
          الهدف: بعد هذا الدرس ستعرف شكل البرنامج وكيف تفتحه لأول مرة.
        </p>
      </header>

      {/* 2. الشرح المبسط مع وسائط توضيحية */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="prose prose-2xl">
            <h2 className="text-3xl text-slate-800">مقدمة بسيطة</h2>
            <p className="text-2xl leading-relaxed">
              الإكسيل هو <strong>"دفتر حسابات ذكي"</strong>. بدلاً من الورقة والقلم، نستخدم المربعات الصغيرة لتنظيم الأسماء والأرقام.
            </p>
          </div>
          
          <div className="bg-yellow-50 p-6 rounded-2xl border-r-8 border-yellow-400">
            <h3 className="text-xl font-bold mb-2">لماذا نتعلم الإكسيل؟</h3>
            <ul className="list-disc list-inside space-y-3 text-xl text-slate-700">
              <li>لأنه يساعدنا في ترتيب مواعيدنا.</li>
              <li>لأنه يحسب الأرقام بسرعة البرق.</li>
              <li>لأنه يفتح لنا أبواباً للعمل وكسب المال[cite: 1].</li>
            </ul>
          </div>
        </div>

        {/* فيديو أو صورة توضيحية */}
        <div className="bg-slate-200 rounded-lesson-card aspect-video flex flex-col items-center justify-center border-4 border-dashed border-slate-300">
          <div className="bg-white p-6 rounded-full shadow-xl mb-4">
            <svg className="w-16 h-16 text-brand-primary" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
          </div>
          <p className="text-xl font-bold text-slate-600">اضغط لمشاهدة فيديو: "أول خطوة في إكسيل"</p>
        </div>
      </section>

      {/* 3. قسم الربح من هذه المهارة */}
      <section className="bg-brand-secondary/10 p-8 rounded-lesson-card border-2 border-brand-secondary">
        <h2 className="text-3xl font-bold text-brand-secondary mb-6 flex items-center gap-3">
          <span>💰</span> كيف تربح من هذا الدرس؟
        </h2>
        <p className="text-2xl mb-4">يمكنك مساعدة أصحاب المحلات في:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm">✅ كتابة قائمة المنتجات وأسعارها.</div>
          <div className="bg-white p-5 rounded-xl shadow-sm">✅ تنظيم أسماء العملاء وأرقام هواتفهم.</div>
        </div>
      </section>

      {/* 4. اختبار سريع - بنفس نمط اختبارات الجهاز الهضمي[cite: 1] */}
      <section className="quiz-card">
        <div className="text-center mb-8">
          <span className="bg-slate-100 text-slate-500 px-6 py-2 rounded-full text-lg font-bold">اختبار الدرس الأول[cite: 1]</span>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-2xl font-bold text-center">أول عضو نراه في برنامج إكسيل (وحدة البناء) هو:</p>
          <div className="grid grid-cols-1 gap-4">
            <button className="text-right p-6 rounded-2xl border-2 border-slate-100 hover:border-brand-primary hover:bg-blue-50 transition-all text-xl font-bold flex justify-between items-center">
              <span>أ) الدائرة</span>
              <span className="opacity-0">⭕</span>
            </button>
            <button className="text-right p-6 rounded-2xl border-2 border-brand-primary bg-blue-50 text-xl font-bold flex justify-between items-center">
              <span>ب) الخلية (المربع الصغير)</span>
              <span>✔</span>
            </button>
            <button className="text-right p-6 rounded-2xl border-2 border-slate-100 hover:border-brand-primary hover:bg-blue-50 transition-all text-xl font-bold flex justify-between items-center">
              <span>ج) القلم</span>
              <span className="opacity-0">⭕</span>
            </button>
          </div>
        </div>
      </section>

      {/* التنقل بين الدروس */}
      <footer className="flex justify-between items-center pt-10">
        <button className="text-slate-400 font-bold text-xl cursor-not-allowed">السابق</button>
        <button className="btn-interactive bg-brand-primary text-white text-2xl shadow-blue-200">
          الدرس الثاني (أعضاء الإكسيل) ←
        </button>
      </footer>

    </div>
  );
}