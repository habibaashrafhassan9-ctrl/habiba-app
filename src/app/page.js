// app/page.js
export default function DigestiveSystemHome() {
  return (
    <div style={{ minHeight: '100-vh', backgroundColor: '#f8fafc', direction: 'rtl', textAlign: 'right', fontFamily: 'sans-serif' }}>
      
      {/* Header - شريط التنقل العلوي */}
      <header style={{ backgroundColor: 'white', padding: '1rem 3rem', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', sticky: 'top', zIndex: 50 }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button style={{ backgroundColor: '#059669', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '9999px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>حول المنصة</button>
          <button style={{ backgroundColor: '#FEF3C7', color: '#92400E', padding: '0.5rem 1.5rem', borderRadius: '9999px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>الاختبار النهائي</button>
          <button style={{ color: '#475569', padding: '0 1rem', fontWeight: 'bold', border: 'none', background: 'none', cursor: 'pointer' }}>الوحدات</button>
          <button style={{ color: '#475569', padding: '0 1rem', fontWeight: 'bold', border: 'none', background: 'none', cursor: 'pointer' }}>الرئيسية</button>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1e293b' }}>جسم الإنسان الذكي</span>
          <div style={{ backgroundColor: '#059669', color: 'white', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900' }}>DS</div>
        </div>
      </header>

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        {/* عنوان المقرر التعليمي */}
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', color: '#1e293b', marginBottom: '1rem' }}>وحدات الجهاز الهضمي</h1>
          <p style={{ fontSize: '1.5rem', color: '#64748b' }}>رحلة الطعام داخل جسمك وكيف تستفيد منها للطاقة والنمو[cite: 1]</p>
        </div>

        {/* حاوية الوحدات */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* الوحدة الأولى */}
          <div style={{ position: 'relative', backgroundColor: 'white', border: '2px solid #10B981', borderRadius: '40px', padding: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden' }}>
             <span style={{ position: 'absolute', right: '20px', top: '-20px', fontSize: '150px', fontWeight: '900', color: '#f1f5f9', zIndex: 0, userSelect: 'none' }}>1</span>
             <div style={{ zIndex: 10, backgroundColor: '#065F46', color: 'white', padding: '1.25rem 2.5rem', borderRadius: '25px', fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer', border: 'none' }}>
              دخول الوحدة
            </div>
            <div style={{ textAlign: 'right', zIndex: 10 }}>
              <h2 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#1e293b', marginBottom: '1rem' }}>الوحدة الأولى: أعضاء الجهاز الهضمي[cite: 1]</h2>
              <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: '1.6', maxWidth: '600px' }}>
                <span style={{ color: '#10B981', fontWeight: '900' }}>الهدف: </span>
                معرفة مفهوم الجهاز الهضمي وتعداد مكوناته كالفم والمعدة والأمعاء[cite: 1].
              </p>
            </div>
          </div>

          {/* الوحدة الثانية */}
          <div style={{ position: 'relative', backgroundColor: 'white', border: '2px solid #F59E0B', borderRadius: '40px', padding: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden' }}>
             <span style={{ position: 'absolute', right: '20px', top: '-20px', fontSize: '150px', fontWeight: '900', color: '#f1f5f9', zIndex: 0, userSelect: 'none' }}>2</span>
             <div style={{ zIndex: 10, backgroundColor: '#B45309', color: 'white', padding: '1.25rem 2.5rem', borderRadius: '25px', fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer', border: 'none' }}>
              دخول الوحدة
            </div>
            <div style={{ textAlign: 'right', zIndex: 10 }}>
              <h2 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#1e293b', marginBottom: '1rem' }}>الوحدة الثانية: الهضم والامتصاص[cite: 1]</h2>
              <p style={{ fontSize: '1.25rem', color: '#475569', lineHeight: '1.6', maxWidth: '600px' }}>
                <span style={{ color: '#F59E0B', fontWeight: '900' }}>الهدف: </span>
                التمييز بين الهضم الميكانيكي والكيميائي وتوضيح دور الأمعاء الدقيقة[cite: 1].
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* زر دائري N */}
      <div style={{ position: 'fixed', bottom: '2rem', left: '2rem', backgroundColor: '#1e293b', color: 'white', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
        DS
      </div>
    </div>
  );
}