import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Policy = () => {
  const { t, language } = useLanguage();

  return (
    <Layout>
      <div className="max-w-3xl mx-auto bg-card p-8 rounded-lg shadow-sm">
        <div className="text-center mb-6">
          <h1 className="text-[30px] font-bold leading-[36px]">
            {t('سياسة الاستخدام والضوابط الأكاديمية', 'Academic Usage & Conduct Policy')}
          </h1>
        </div>

        <hr className="border-border my-4" />

        <section className={`prose prose-sm md:prose lg:prose-lg mx-auto ${language === 'ar' ? 'text-right' : 'text-left'}`} style={{lineHeight: 1.7}}>
          <h2 className="text-lg font-semibold">{t('🔹 تنويه قانوني:', '🔹 Legal Disclaimer:')}</h2>
          <p>
            {t(
              'موقع مركز البحوث الأكاديمية يقدم خدمات دعم أكاديمي واستشارات علمية فقط، ولا يبيع أبحاثًا جاهزة أو يقدّم أعمالًا يمكن اعتبارها غشًّا أكاديميًا. جميع الخدمات المقدمة تهدف إلى مساعدة الطالب على تطوير مهاراته وصياغة بحثه بنفسه، من خلال التوجيه والتحليل والمراجعة الأكاديمية.',
              'Academic Research Hub provides academic support and research guidance services only. We do not sell ready-made papers or participate in any form of academic dishonesty. All services aim to help students improve their research skills, develop their academic writing, and receive proper guidance.'
            )}
          </p>

          <hr className="border-border my-4" />

          <p>
            {t(
              'باستخدامك لموقعنا، فإنك توافق على استخدام الخدمات للأغراض التعليمية المشروعة فقط، وعدم إعادة نشر أو بيع أو تقديم أي من المواد لأغراض مخالفة للأمانة الأكاديمية.',
              'By using our website, you agree to use the services solely for legitimate educational purposes and not to misuse, resell, or submit provided materials as your own academic work.'
            )}
          </p>

          <hr className="border-border my-4" />

        </section>

        <div className="mt-8 flex justify-center">
          <Link to="/">
            <Button size="lg">{t('العودة إلى الصفحة الرئيسية', 'Back to Home')}</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Policy;
