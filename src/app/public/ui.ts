import { Component, inject, input } from '@angular/core';
import { TranslationService } from '../core/services/translation.service';

export class Copy {
  readonly locale = inject(TranslationService);
  text(en: string, ar: string) {
    return this.locale.isRTL ? ar : en;
  }
}
@Component({
  selector: 'ck-icon',
  template: `<svg
    width="20"
    height="20"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <use [attr.href]="'/codik/icons.svg#' + name()" />
  </svg>`,
})
export class Icon {
  name = input.required<string>();
}

export const subjects = [
  ['terminal', 'Programming Fundamentals', 'أساسيات البرمجة'],
  [
    'server',
    'Backend Development',
    'تطوير الواجهات الخلفية',
    'Java Spring جافا سبرينج',
  ],
  ['panels-top-left', 'Frontend Development', 'تطوير الواجهات الأمامية'],
  ['layers', 'Full Stack Development', 'تطوير الويب المتكامل'],
  ['smartphone', 'Mobile Development', 'تطوير تطبيقات الهاتف'],
  ['database', 'Databases', 'قواعد البيانات'],
  ['cloud', 'DevOps & Cloud', 'العمليات والسحابة'],
  ['circuit-board', 'Software Architecture', 'معمارية البرمجيات'],
  ['brain', 'Artificial Intelligence', 'الذكاء الاصطناعي'],
  ['bug', 'Software Testing', 'اختبار البرمجيات'],
  ['shield-check', 'Cybersecurity', 'الأمن السيبراني'],
  ['messages-square', 'Interview Preparation', 'الاستعداد للمقابلات'],
] as const;
export const sections = [
  [
    'Learning Paths',
    'مسارات التعلم',
    'Guided sequences of courses and projects. No public paths yet.',
    'سلاسل من الدورات والمشروعات. لا توجد مسارات منشورة بعد.',
  ],
  [
    'Practice',
    'تمارين البرمجة',
    'Coding exercises and assessments are planned. No public exercises yet.',
    'نعمل على إعداد تمارين البرمجة والتقييمات. لا توجد تمارين عامة بعد.',
  ],
  [
    'Bootcamps',
    'البوتكامبات',
    'Java Backend is our first planned track. Contact us about mentoring and future cohorts.',
    'تطوير الواجهات الخلفية بلغة جافا هو مسارنا الأول المخطط له. تواصل معنا لمعرفة تفاصيل الإرشاد والدفعات القادمة.',
  ],
  [
    'Request Access',
    'اطلب الاشتراك',
    'Interested in joining Codik Academy? Contact our team to explore available programs and enrollment options.',
    'حابب تبدأ رحلتك مع كوديك أكاديمي؟ تواصل معانا لمعرفة البرامج المتاحة وتفاصيل الاشتراك.',
  ],
] as const;
