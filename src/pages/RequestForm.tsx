import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Loader2, Upload } from 'lucide-react';

const RequestForm = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    level: '',
    university: '',
    department: '',
    topic: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let attachmentUrl = null;

      // Upload file if provided
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('attachments')
          .upload(fileName, file);

        if (uploadError) throw uploadError;
        attachmentUrl = fileName;
      }

      // Insert order
      const { data, error } = await supabase
        .from('research_orders')
        .insert({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          level: formData.level as 'بكالوريوس' | 'ماجستير' | 'دكتوراه' | 'سيمنار',
          university: formData.university,
          department: formData.department,
          topic: formData.topic,
          notes: formData.notes || null,
          attachment_url: attachmentUrl,
        })
        .select()
        .single();

      if (error) throw error;

      // Attempt to notify admins via Edge Function (silent)
      (async () => {
        try {
          const resp = await fetch('https://weydztqinhqkyjmspqsu.supabase.co/functions/v1/notify-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId: data.id }),
          });

          const json = await resp.json().catch(() => ({}));

          if (resp.ok && json && json.success) {
            toast({
              title: t('تم إرسال الطلب', 'Request Submitted'),
              description: t('🔔 تم إعلام الإدارة عبر تليجرام', '🔔 Admin has been notified via Telegram'),
            });
          } else {
            // non-blocking warning
            toast({
              title: t('تم إرسال الطلب', 'Request Submitted'),
              description: t('تنبيه: لم يتم إعلام الإدارة عبر تليجرام تلقائي��ا', 'Notice: Admin notification via Telegram failed'),
            });
          }
        } catch (err) {
          // silent failure, show small notice
          toast({
            title: t('تم إرسال الطلب', 'Request Submitted'),
            description: t('تنبيه: لم يتم إعلام الإدارة ��بر تليجرام تلقائيًا', 'Notice: Admin notification via Telegram failed'),
          });
        }
      })();

      // Navigate to payment page with order ID
      navigate(`/payment?orderId=${data.id}`);

      toast({
        title: t('تم إرسال الطلب', 'Request Submitted'),
        description: t('يرجى متابعة عملية الدفع', 'Please proceed to payment'),
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('خطأ', 'Error'),
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">
              {t('نموذج طلب مساعدة أكاديمية', 'Academic Assistance Request Form')}
            </CardTitle>
            <CardDescription>
              {t('املأ التفاصيل التالية لنقدم لك الدعم المناسب في إعداد بحثك أو مشروعك العلمي.', 'Fill in the details below so we can provide appropriate support for preparing your research or academic project.')}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">{t('الاسم الكامل', 'Full Name')} *</Label>
                <Input
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t('البريد الإلكتروني', 'Email')} *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{t('رقم الهاتف', 'Phone Number')} *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="level">{t('الدرجة الأكاديمية', 'Academic Level')} *</Label>
                <Select required value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('اختر الدرجة', 'Select Level')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="بكالوريوس">{t('بكالوريوس', 'Bachelor')}</SelectItem>
                    <SelectItem value="ماجستير">{t('ماجستير', 'Master')}</SelectItem>
                    <SelectItem value="دكتوراه">{t('دكتوراه', 'PhD')}</SelectItem>
                    <SelectItem value="سيمنار">{t('سيمنار', 'Seminar')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="university">{t('اسم الجامعة', 'University Name')} *</Label>
                  <Input
                    id="university"
                    required
                    value={formData.university}
                    onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">{t('الكلية / القسم', 'College / Department')} *</Label>
                  <Input
                    id="department"
                    required
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="topic">{t('عنوان البحث أو الموضوع', 'Research Title or Topic')} *</Label>
                <Input
                  id="topic"
                  required
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">{t('ملاحظات أو تفاصيل إضافية', 'Additional Notes or Details')}</Label>
                <Textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={t('اختياري', 'Optional')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="file">{t('رفع ملف مرفق (PDF أو DOCX)', 'Upload Attachment (PDF or DOCX)')}</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="file"
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="cursor-pointer"
                  />
                  <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                {file && <p className="text-sm text-muted-foreground">{file.name}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t('جارٍ الإرسال...', 'Submitting...')}
                  </>
                ) : (
                  t('إرسال الطلب والمتابعة للدفع', 'Submit and Proceed to Payment')
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default RequestForm;
