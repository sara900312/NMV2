import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { GraduationCap, Languages } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  return (
    <div className={`${language === 'en' ? 'font-inter' : 'font-cairo'} min-h-screen bg-background`}>
      <header className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center shadow-md">
                <GraduationCap className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-foreground leading-tight">
                <div className="flex items-center gap-2">
                  <div className="font-bold">NEOMART</div>
                </div>
              </h1>
              <div className="text-xs text-muted-foreground mt-0.5">{t('دعم أكاديمي ومساعدة بحثية', 'Academic Support & Research Assistance')}</div>
              </div>
            </Link>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
                className="font-semibold"
              >
                <span className="flex items-center gap-2" style={{ direction: 'ltr' }}>
                  <Languages className="w-4 h-4" />
                  <span>{language === 'ar' ? 'English' : 'عربي'}</span>
                </span>
              </Button>
              
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      
      <footer className="border-t border-border bg-muted mt-auto py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground space-y-2">
          <div className="flex items-center justify-center gap-4">
            <Link to="/contact" className="text-xs text-muted-foreground hover:underline">📞 {t('اتصل بنا', 'Contact Us')}</Link>
            <Link to="/policy" className="text-xs text-muted-foreground hover:underline">🔗 {t('سياسة الاستخدام والضوابط الأكاديمية', 'Academic Usage & Conduct Policy')}</Link>
          </div>
          <div className="text-xs text-muted-foreground">
            <div>✉️ <a href="https://t.me/boost/UniRes0" target="_blank" rel="noreferrer" className="hover:underline">contact t.me/NMAcademic</a></div>
            <div>💬 <a href="https://t.me/neomart" target="_blank" rel="noreferrer" className="hover:underline">Telegram</a></div>
          </div>
          <p className="mt-2">{t('© 2025 NEOMART Academic Research Hub — All Rights Reserved.', '© 2025 NEOMART Academic Research Hub — All Rights Reserved.')}</p>
        </div>
      </footer>
    </div>
  );
};
