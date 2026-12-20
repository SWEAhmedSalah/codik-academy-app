import { Component, DestroyRef, effect, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Copy, Icon, subjects } from '../ui';
import { LearningCard } from '../learning-card';
import { Lesson, exercises } from './lesson';
import { AlumniStory, FeaturedPath, ProgramList } from './features';
import { PublicCatalog } from './catalog';
import { questions, journey } from './content';

@Component({
  imports: [Icon, Lesson, LearningCard, AlumniStory, FeaturedPath, ProgramList],
  providers: [PublicCatalog],
  templateUrl: './home.html',
  styleUrls: ['./home.css', './discovery.css'],
})
export class Home extends Copy {
  readonly catalog = inject(PublicCatalog);

  readonly topics = subjects;
  readonly questions = questions;
  readonly steps = journey;
  readonly tasks = exercises;
  readonly filters = [
    ['all', 'All', 'الكل'],
    ['video', 'Video Courses', 'دورات الفيديو'],
    ['book-open', 'Interactive Articles', 'مقالات تفاعلية'],
    ['free', 'Free', 'مجاني'],
    ['premium', 'Premium', 'مميز'],
  ] as const;
  number = 37;
  constructor() {
    super();
    const title = inject(Title),
      meta = inject(Meta);
    const original = title.getTitle(),
      description = meta.getTag("name='description'")?.content;
    effect(() => {
      title.setTitle(
        this.text(
          'Codik Academy | Learn. Practice. Build.',
          'أكاديمية كوديك | تعلّم. تدرّب. ابنِ.',
        ),
      );
      meta.updateTag({
        name: 'description',
        content: this.text(
          'Explore software engineering at Codik Academy. Try a free programming lesson, quiz and coding task, or ask about bootcamps and project mentorship.',
          'استكشف هندسة البرمجيات مع أكاديمية كوديك. جرّب درسًا مجانيًا واختبارًا وتمرينًا برمجيًا واسأل عن البوتكامبات وإرشاد المشاريع.',
        ),
      });
    });
    inject(DestroyRef).onDestroy(() => {
      title.setTitle(original);
      if (description)
        meta.updateTag({ name: 'description', content: description });
      else meta.removeTag("name='description'");
    });
  }
  jump(target: HTMLElement) {
    if (target instanceof HTMLDetailsElement) {
      target.hidden = false;
      target.open = true;
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
}
