import { company, navigation, reasons, services } from './site.js';
import { posts } from './work.js';
import { postTranslations, projectCategories, projectTitles, serviceTranslations } from './arabic.js';

export const arabicLanguage = 'ar-AE';

const arabicNavigation = ['الرئيسية', 'من نحن', 'الخدمات', 'أعمالنا', 'المدونة', 'تواصل معنا'];
const arabicReasons = [
  ['لماذا تختارنا؟', 'نتولى التصميم والإنتاج والتركيب، ونعمل معك في كل مرحلة من مراحل المشروع.'],
  ['خبرة متخصصة', 'خبرة في الطباعة كبيرة الحجم وتصنيع اللوحات وتجهيز أجنحة المعارض.'],
  ['التسليم في الموعد', 'ننسّق مواعيد الإنتاج والتركيب وفق الجدول الزمني لمشروعك أو فعاليتك.'],
];

const arabicBanners = new Set([
  'services', 'portfolio', 'blogs', 'digital-printing', 'exhibition-stands', 'event-management',
  'signage', 'vehicle-graphics', 'branding-packaging', 'social-media-campaigns',
  'ai-generated-designs', 'graphic-design',
]);

export function getLocale(url) {
  const pathname = url.pathname.replace(/\/?$/, '/');
  const isArabic = pathname.startsWith('/ar/');
  const path = isArabic ? pathname.slice(3) : pathname;
  const t = (english, arabic) => isArabic ? arabic : english;
  const link = (href) => `${isArabic ? '/ar' : ''}${href}`;
  const media = (name) => `/media/${isArabic ? 'ar/' : ''}${name}.webp`;
  const banner = (name) => name && (!isArabic || arabicBanners.has(name)) ? media(`banner-${name}`) : undefined;
  const category = (name) => t(name, projectCategories[name]);

  return {
    isArabic, path, t, link, media, banner, category,
    lang: t('en', arabicLanguage),
    dir: t('ltr', 'rtl'),
    companyName: t(company.name, 'سبوت كلر لخدمات التصميم'),
    address: t(company.address, 'مركز ميسا للأعمال، آيريس باي، مكتب 903، الطابق التاسع، الخليج التجاري، دبي، الإمارات العربية المتحدة'),
    quote: t('Get a Quote', 'اطلب عرض سعر'),
    navigation: navigation.map(([label, href], index) => [t(label, arabicNavigation[index]), link(href)]),
    reasons: reasons.map((reason, index) => ({
      ...reason,
      title: t(reason.title, arabicReasons[index][0]),
      text: t(reason.text, arabicReasons[index][1]),
    })),
    services: isArabic ? services.map(service => ({ ...service, ...serviceTranslations[service.slug] })) : services,
    posts: isArabic ? posts.map(post => ({ ...post, ...postTranslations[post.slug] })) : posts,
    projectTitle: (project) => t(project.title, project.arabicTitle ?? projectTitles[project.slug]),
  };
}
