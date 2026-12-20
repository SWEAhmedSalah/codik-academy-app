import { InjectionToken } from '@angular/core';
import type { LearningItem } from '../learning-card';

export type Local = readonly [string, string];
export interface Resource {
  title: Local;
  label: Local;
  image: string;
  kind: 'video' | 'book-open';
  access: NonNullable<LearningItem['access']>;
  action: 'watch' | 'read' | 'digit' | 'preview';
  duration?: Local;
}
export const previewContent = new InjectionToken<readonly Resource[]>(
  'home preview',
  { providedIn: 'root', factory: () => [] },
);
export const resources: readonly Resource[] = [
  {
    title: ['Even or odd? The remainder operator', 'زوجي أم فردي؟ باقي القسمة'],
    label: ['Video lesson', 'درس فيديو'],
    image: '/codik/remainder.svg',
    kind: 'video',
    access: 'free',
    action: 'watch',
    duration: ['12 seconds', '١٢ ثانية'],
  },
  {
    title: ['How the % operator works', 'كيف يعمل عامل باقي القسمة؟'],
    label: ['Interactive article', 'مقال تفاعلي'],
    image: '/codik/layers.svg',
    kind: 'book-open',
    access: 'free',
    action: 'read',
  },
  {
    title: ['Extract the last digit', 'استخراج رقم الآحاد'],
    label: ['Interactive article', 'مقال تفاعلي'],
    image: '/codik/digits.svg',
    kind: 'book-open',
    access: 'free',
    action: 'digit',
  },
];
export interface Path {
  title: Local;
  description: Local;
  image: string;
  tags: string[];
  level: Local;
  access: Local;
  duration?: Local;
  courses?: number;
  projects?: number;
  steps: { title: Local; tab: number }[];
}
export const intro: Path = {
  title: ['Programming fundamentals', 'أساسيات البرمجة'],
  description: [
    'Start with a visual puzzle. Follow the same idea from a few lines of code to a test of your own.',
    'ابدأ بلغز بصري، ثم تتبّع الفكرة في بضعة أسطر من الكود واختبرها بنفسك.',
  ],
  tags: ['Java', '%', 'boolean'],
  level: ['Beginner', 'مبتدئ'],
  access: ['Free sample path', 'مسار تجريبي مجاني'],
  image: '/codik/path.svg',
  steps: [
    { title: ['Visualize a remainder', 'شاهد كيف نحسب الباقي'], tab: 0 },
    { title: ['Read a condition', 'افهم الشرط البرمجي'], tab: 1 },
    { title: ['Test your reasoning', 'اختبر فهمك'], tab: 2 },
    { title: ['Complete the expression', 'أكمل التعبير البرمجي'], tab: 3 },
  ],
};
export const journey = [
  [
    'video',
    'Watch or read',
    'شاهد أو اقرأ',
    'See a concept in motion or inspect the code.',
    'شاهد الفكرة أو اقرأ الكود.',
  ],
  [
    'list-filter',
    'Check your understanding',
    'اختبر فهمك',
    'Predict the result before revealing the answer.',
    'توقّع النتيجة قبل عرض الإجابة.',
  ],
  [
    'terminal',
    'Complete a coding task',
    'أكمل مهمة برمجية',
    'Fill the gap in a short expression.',
    'أكمل الجزء الناقص من الكود.',
  ],
  [
    'messages-square',
    'Receive feedback',
    'احصل على ملاحظات',
    'Use the hint to refine your answer.',
    'استفد من التلميح لتصحيح إجابتك.',
  ],
  [
    'layers',
    'Build a real project',
    'ابنِ مشروعًا حقيقيًا',
    'Ask about project mentorship and code reviews.',
    'اسأل عن إرشاد المشاريع ومراجعة الكود.',
  ],
] as const;
export interface Program {
  id: string;
  title: Local;
  description: Local;
  audience: Local;
  format: Local;
  features: Local;
  duration?: Local;
  verifiedPrice?: Local;
  availability?: Local;
  message: Local;
}
export const programs: Program[] = [
  {
    id: 'self-paced',
    title: ['Self-Paced Learning Programs', 'برامج التعلّم الذاتي'],
    description: ['Study around your schedule.', 'نظّم دراستك حسب وقتك.'],
    audience: ['Independent learners', 'لمن يفضّل الدراسة المستقلة'],
    format: ['Recorded lessons', 'دروس مسجّلة'],
    features: [
      'Lesson resources and practical assignments',
      'مصادر للدروس وواجبات عملية',
    ],
    message: [
      'I’m interested in self-paced programs. Which recordings are available and how long can I access them?',
      'مهتم ببرامج التعلم الذاتي. ما الدروس المتاحة ومدة الوصول إليها؟',
    ],
  },
  {
    id: 'guided',
    title: ['Guided Bootcamps', 'البوتكامبات الموجّهة'],
    description: [
      'Follow a structured curriculum with a mentor.',
      'تعلّم وفق خطة واضحة مع مرشد.',
    ],
    audience: [
      'Learners who want a study schedule',
      'لمن يحتاج إلى جدول دراسي',
    ],
    format: ['Guided cohort', 'دفعة بإرشاد مدرّب'],
    features: [
      'Milestones and instructor feedback',
      'مراحل محددة وملاحظات المدرّب',
    ],
    message: [
      'Could you share the next guided bootcamp schedule and prerequisites?',
      'ممكن أعرف مواعيد البوتكامبات الموجّهة ومتطلبات الالتحاق؟',
    ],
  },
  {
    id: 'mentoring',
    title: ['Project Mentorship', 'إرشاد المشاريع'],
    description: [
      'Work through the decisions behind a software project.',
      'ناقش القرارات التقنية أثناء بناء مشروع برمجي.',
    ],
    audience: [
      'Developers with coding experience',
      'لمن لديه خبرة في كتابة الكود',
    ],
    format: ['Project-based mentoring', 'إرشاد قائم على المشاريع'],
    features: [
      'Project planning and human code review',
      'تخطيط المشروع ومراجعة الكود مع مرشد',
    ],
    message: [
      'I would like to ask about project mentorship and code reviews.',
      'حابب أعرف تفاصيل إرشاد المشاريع ومراجعات الكود.',
    ],
  },
  {
    id: 'advanced',
    title: ['Advanced Engineering Bootcamps', 'بوتكامبات الهندسة المتقدمة'],
    description: [
      'Explore the trade-offs behind distributed systems.',
      'ادرس المفاضلات عند تصميم الأنظمة الموزّعة.',
    ],
    audience: ['Experienced engineers', 'للمهندسين ذوي الخبرة'],
    format: ['Advanced guided study', 'دراسة متعمقة بإشراف مدرّب'],
    features: [
      'Architecture discussions and system design exercises',
      'نقاشات معمارية وتمارين تصميم الأنظمة',
    ],
    message: [
      'What background is needed for the advanced engineering bootcamp?',
      'ما المتطلبات السابقة لبوتكامب الهندسة المتقدمة؟',
    ],
  },
];
export interface Story {
  approved: boolean;
  consented: boolean;
  verified: boolean;
  name: string;
  program: string;
  role: string;
  company: string;
  quote: Local;
  approvedPhoto?: string;
  linkedIn?: string;
}
export const stories: Story[] = [];
export const questions = [
  [
    'How can I learn here?',
    'كيف أتعلم هنا؟',
    'Start with the short video or interactive reading. The quiz and coding task cover the same idea. Ask the team which formats a program offers.',
    'ابدأ بالفيديو القصير أو القراءة التفاعلية. جرّب الاختبار والتمرين على الفكرة نفسها. اسأل الفريق عن أسلوب الدراسة في كل برنامج.',
  ],
  [
    'What can I try for free?',
    'ماذا يمكنني تجربته مجانًا؟',
    'The sample lesson, quiz and two practice tasks on this page work without an account. Your answers stay in this page until you leave.',
    'الدرس والاختبار والتمرينان في هذه الصفحة متاحة دون حساب. تبقى إجاباتك في الصفحة حتى تغادرها.',
  ],
  [
    'How long can I access recordings?',
    'ما مدة الوصول إلى التسجيلات؟',
    'Access depends on your program. Confirm the included recordings and access period with the team before enrolling.',
    'تختلف المدة حسب البرنامج. تأكد من التسجيلات المشمولة ومدة الوصول مع الفريق قبل الاشتراك.',
  ],
  [
    'How do assignments work?',
    'كيف أُسلّم الواجبات؟',
    'Where a lesson includes an assignment, follow its submission instructions and deadline in your student workspace. The sample here only checks a missing number.',
    'إذا كان للدرس واجب فاتبع تعليمات التسليم والموعد المحدد في مساحة الطالب. تمرين الصفحة يتحقق من العدد الناقص فقط.',
  ],
  [
    'Is mentorship included?',
    'هل يشمل البرنامج إرشادًا؟',
    'Mentoring and review schedules depend on the program. Ask about review frequency and project scope.',
    'يعتمد الإرشاد على البرنامج. اسأل عن عدد المراجعات ونطاق المشروع.',
  ],
  [
    'How do I enroll?',
    'كيف أشترك؟',
    'Choose Request Access to contact Codik Academy on WhatsApp. The team can confirm availability and next steps. Sending an inquiry does not grant access.',
    'اختر اطلب الاشتراك للتواصل معنا عبر واتساب. يؤكد الفريق التوافر والخطوات التالية. الاستفسار وحده لا يفعّل الاشتراك.',
  ],
  [
    'Do I need programming experience?',
    'هل أحتاج إلى خبرة سابقة؟',
    'You only need basic division for the sample lesson. For advanced programs, confirm the technical prerequisites first.',
    'يكفي فهم القسمة لتجربة الدرس. تحقّق من المتطلبات التقنية قبل اختيار برنامج متقدّم.',
  ],
] as const;
