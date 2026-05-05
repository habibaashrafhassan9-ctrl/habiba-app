// app/layout.js
import "./globals.css";

export const metadata = {
  title: "منصة إكسيل الميسرة | Excel Academy",
  description: "منصة تعليمية مخصصة لتعليم الإكسيل والربح منه بطريقة مبسطة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-slate-50 text-slate-900 overflow-x-hidden">
        {/* Container الرئيسي لضمان عدم تشتت الانتباه */}
        <div className="flex flex-col min-h-screen">
          
          {/* محتوى الصفحة */}
          <main className="flex-grow">
            {children}
          </main>

          {/* تذييل الصفحة البسيط - Footer */}
          <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 shadow-inner">
            <div className="max-w-5xl mx-auto px-6">
              <p className="text-xl font-bold">كل الأماني لك بالتوفيق في رحلة تعلمك ✨</p>
              <p className="mt-2 text-sm">منصة إكسيل الميسرة - 2026</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}