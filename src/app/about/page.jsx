// app/about/page.js
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-right" dir="rtl">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">قصتنا وهدفنا</h1>
        <p className="text-2xl opacity-90 max-w-2xl mx-auto">
          نحن هنا لنجعل التكنولوجيا سهلة ومتاحة للجميع، لأن الإبداع ليس له حدود.
        </p>
      </section>

      <main className="max-w-4xl mx-auto p-8 space-y-16">
        
        {/* رؤيتنا */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-700 border-r-8 border-blue-500 pr-4">رؤيتنا</h2>
            <p className="text-2xl text-slate-700 leading-relaxed">
              نؤمن أن برنامج <strong>إكسيل</strong> ليس مجرد أرقام، بل هو أداة قوية تفتح أبواب العمل والرزق لكل شخص، مهما كانت التحديات التي يواجهها.
            </p>
          </div>
          <div className="bg-slate-100 h-64 rounded-3xl flex items-center justify-center">
             <span className="text-6xl">🌟</span>
          </div>
        </div>

        {/* ماذا نقدم؟ */}
        <section className="bg-slate-50 p-10 rounded-3xl shadow-inner">
          <h2 className="text-3xl font-bold text-center mb-10">لماذا تختار منصتنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-b-4 border-green-400">
              <h3 className="text-2xl font-bold mb-3 text-green-700">شرح ميسّر</h3>
              <p className="text-xl text-slate-600">نستخدم لغة بسيطة وصوراً واضحة بعيدة عن التعقيد، تماماً كما في دروس العلوم البسيطة.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border-b-4 border-blue-400">
              <h3 className="text-2xl font-bold mb-3 text-blue-700">دعم مالي</h3>
              <p className="text-xl text-slate-600">لا نعلمك البرنامج فقط، بل ندلك على طرق حقيقية لكسب المال واستغلال مهاراتك.</p>
            </div>
          </div>
        </section>

        {/* رسالة تشجيعية */}
        <div className="text-center space-y-6 py-10">
          <h2 className="text-3xl font-bold text-slate-800">أنت بطل قصتنا القادم!</h2>
          <p className="text-2xl text-slate-600 italic">
            "العجز الحقيقي هو عجز الإرادة، وبوجود الإرادة.. كل مربع في الإكسيل هو فرصة جديدة."
          </p>
          <div className="pt-6">
            <button className="bg-blue-600 text-white px-12 py-4 rounded-full text-2xl font-black shadow-xl hover:bg-blue-700 transition-all active:scale-95">
              ابدأ رحلتك الآن
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}