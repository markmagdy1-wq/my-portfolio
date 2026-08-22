// كل ملف JSON جوه src/content/projects/ بيتقرا هنا تلقائي وقت الـ build.
// أي مشروع جديد يضيفه الـ CMS ويتعمله push هيظهر هنا من غير أي تعديل يدوي.
const modules = import.meta.glob('/src/content/projects/*.json', { eager: true });

export const projects = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => new Date(b.date) - new Date(a.date));
