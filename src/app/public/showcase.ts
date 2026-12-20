import { FormsModule } from '@angular/forms';
import { Component, signal } from '@angular/core';
import { Copy, Icon } from './ui';
import { LearningCard, LearningItem } from './learning-card';

@Component({
  imports: [FormsModule, Icon, LearningCard],
  templateUrl: './showcase.html',
  styleUrl: './showcase.css',
})
export class Showcase extends Copy {
  readonly filter = signal('');
  readonly kind = signal('');
  readonly saved = signal(false);
  readonly invalidEmail = signal(false);
  readonly palette = [
    'bg',
    'panel',
    'line',
    'muted',
    'ink',
    'accent',
    'lime',
    'error',
  ];
  readonly tabs = [
    ['Cards', 'البطاقات'],
    ['Foundations', 'الأساسيات'],
    ['Controls', 'عناصر التحكم'],
    ['States', 'الحالات'],
  ];
  tab = 0;
  readonly titles = {
    video: ['Designing resilient APIs', 'تصميم واجهات برمجية موثوقة'],
    'book-open': ['Inside a database index', 'كيف تعمل فهارس قواعد البيانات؟'],
    route: ['Cloud engineering', 'هندسة الحوسبة السحابية'],
  } as const;
  get items(): LearningItem[] {
    return [
      {
        kind: 'video',
        label: this.text('Video course', 'دورة فيديو'),
        title: this.text(...this.titles['video']),
        level: this.text('Intermediate', 'متوسط'),
        duration: this.text('4 hours', '٤ ساعات'),
        image: '/codik/layers.svg',
        access: 'included',
        lessons: 16,
        quizzes: true,
        assignments: true,
        instructor: this.text('Demo instructor', 'مدرّب تجريبي'),
      },
      {
        kind: 'book-open',
        label: this.text('Interactive article', 'مقال تفاعلي'),
        title: this.text(...this.titles['book-open']),
        level: this.text('Beginner', 'مبتدئ'),
        duration: this.text('12 min read', '١٢ دقيقة للقراءة'),
        image: '/codik/index.svg',
        access: 'free',
        interactive: true,
        practice: true,
      },
      {
        kind: 'route',
        label: this.text('Learning path', 'مسار تعلّم'),
        title: this.text(...this.titles['route']),
        level: this.text('Intermediate', 'متوسط'),
        duration: this.text('24 hours', '٢٤ ساعة'),
        courses: 5,
        projects: 3,
        access: 'premium',
        image: '/codik/path.svg',
      },
    ];
  }
  get examples(): LearningItem[] {
    const [course, article, path] = this.items;
    return [
      { ...course, access: 'enrolled', image: undefined },
      { ...article, locked: true, image: undefined },
      ...[42, 100].map((progress) => ({
        ...path,
        access: 'enrolled' as const,
        image: undefined,
        progress,
      })),
    ];
  }
  get results() {
    return this.items.filter(
      (i) =>
        (!this.kind() || i.kind === this.kind()) &&
        this.titles[i.kind].some((title) =>
          title.toLowerCase().includes(this.filter().trim().toLowerCase()),
        ),
    );
  }
  reset() {
    this.filter.set('');
    this.kind.set('');
  }
}
