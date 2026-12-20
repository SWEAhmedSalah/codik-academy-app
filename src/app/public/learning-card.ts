import { Component, input } from '@angular/core';
import { Copy, Icon } from './ui';

const accessLabels = {
  free: ['Free', 'مجاني'],
  premium: ['Premium', 'مميز'],
  included: ['Included in plan', 'ضمن الخطة'],
  enrolled: ['Enrolled', 'مشترك'],
} as const;

interface BaseItem {
  label: string;
  title: string;
  image?: string;
  level?: string;
  duration?: string;
  access?: keyof typeof accessLabels;
  locked?: boolean;
}

export type LearningItem = BaseItem &
  (
    | {
        kind: 'video';
        instructor?: string;
        lessons?: number;
        quizzes?: boolean;
        assignments?: boolean;
      }
    | { kind: 'book-open'; interactive?: boolean; practice?: boolean }
    | { kind: 'route'; courses?: number; projects?: number; progress?: number }
  );

@Component({
  selector: 'ck-learning-card',
  imports: [Icon],
  templateUrl: './learning-card.html',
  styleUrl: './learning-card.css',
})
export class LearningCard extends Copy {
  item = input.required<LearningItem>();
  readonly accessLabels = accessLabels;
  count(value: number) {
    return value.toLocaleString(this.locale.isRTL ? 'ar-EG' : 'en');
  }
  get details() {
    const i = this.item();
    switch (i.kind) {
      case 'video':
        return [
          i.instructor &&
            this.text('Instructor · ', 'المدرّب · ') + i.instructor,
          i.lessons != null &&
            this.text('Lessons · ', 'الدروس · ') + this.count(i.lessons),
          i.quizzes && this.text('Quizzes', 'اختبارات قصيرة'),
          i.assignments && this.text('Assignments', 'واجبات تطبيقية'),
        ].filter(Boolean);
      case 'book-open':
        return [
          i.interactive && this.text('Interactive examples', 'أمثلة تفاعلية'),
          i.practice && this.text('Practice exercises', 'تمارين تطبيقية'),
        ].filter(Boolean);
      case 'route':
        return [
          i.projects != null &&
            this.text('Projects · ', 'المشروعات · ') + this.count(i.projects),
        ].filter(Boolean);
    }
  }
}
