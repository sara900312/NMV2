import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Contact = () => {
  const { t, language } = useLanguage();

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-center">{t('اتصل بنا', 'Contact Us')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 text-right" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              <p className="text-lg font-medium">{t('📞 اتصل بنا', '📞 Contact Us')}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="font-semibold w-32">{t('الهاتف', 'Phone')}:</div>
                  <div className="text-muted-foreground">+964 7776845909</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="font-semibold w-32">{t('البريد الإلكتروني', 'Email')}:</div>
                  <div className="text-muted-foreground">neomart.space@gmail.com</div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">{t('سنحاول الرد خلال 24 ساعة عمل.', 'We will try to respond within 24 business hours.')}</p>

              <div className="flex justify-center">
                <Link to="/">
                  <Button variant="outline">{t('العودة إلى الصفحة الرئيسية', 'Back to Home')}</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Contact;
