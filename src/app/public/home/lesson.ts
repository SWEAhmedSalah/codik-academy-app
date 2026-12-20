import { Component, ElementRef, inject, signal } from '@angular/core';
import { Copy, Icon } from '../ui';

export const exercises = [
  {
    title: ['Check if a number is even', 'هل العدد زوجي؟'],
    prompt: [
      'Choose the divisor that leaves zero for every even number and one for every odd number.',
      'اختر المقسوم عليه بحيث يكون الباقي صفرًا لكل عدد زوجي وواحدًا لكل عدد فردي.',
    ],
    sample: '7 → 1   ·   8 → 0',
    answer: '2',
    hint: ['Think of making pairs.', 'فكّر في تكوين أزواج.'],
  },
  {
    title: ['Find the last digit', 'أوجد رقم الآحاد'],
    prompt: [
      'Which divisor leaves just the units digit of any positive integer?',
      'ما المقسوم عليه الذي يُبقي رقم الآحاد فقط لأي عدد صحيح موجب؟',
    ],
    sample: '37 → 7   ·   80 → 0',
    answer: '10',
    hint: ['How many units make a ten?', 'كم وحدة تكوّن عشرة؟'],
  },
] as const;

@Component({
  selector: 'ck-lesson',
  imports: [Icon],
  templateUrl: './lesson.html',
  styleUrl: './lesson.css',
})
export class Lesson extends Copy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly tabs = [
    ['video', 'Video Lesson', 'درس فيديو'],
    ['book-open', 'Interactive Reading', 'قراءة تفاعلية'],
    ['list-filter', 'Quiz', 'اختبار'],
    ['terminal', 'Coding Task', 'مهمة برمجية'],
  ] as const;
  readonly tasks = exercises;
  readonly solved = signal(new Set<number>());
  readonly choices = [0, 1, 4];
  current = 0;
  selected: number | null = null;
  submitted = false;
  task = 0;
  answer = '';
  verdict: boolean | null = null;
  reading = 7;
  videoError = false;
  playing = false;
  async play(video: HTMLVideoElement) {
    try {
      await video.play();
      this.playing = true;
      video.focus({ preventScroll: true });
    } catch {
      this.videoError = true;
    }
  }
  select(index: number) {
    if (index !== 0) this.playing = false;
    this.current = index;
    const tabs =
      this.host.nativeElement.querySelectorAll<HTMLButtonElement>('[role=tab]');
    tabs[index].focus({ preventScroll: true });
  }
  open(index: number, exercise = 0) {
    if (index === 3 && exercise !== this.task) {
      this.task = exercise;
      this.reset();
    }
    this.select(index);
    this.host.nativeElement.scrollIntoView({ block: 'center' });
  }
  move(e: KeyboardEvent) {
    const delta = this.locale.isRTL ? -1 : 1;
    const next: Record<string, number> = {
      ArrowRight: this.current + delta,
      ArrowLeft: this.current - delta,
      Home: 0,
      End: this.tabs.length - 1,
    };
    if (!Object.hasOwn(next, e.key)) return;
    e.preventDefault();
    this.select((next[e.key] + this.tabs.length) % this.tabs.length);
  }
  check() {
    const normalized = this.answer
      .trim()
      .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632));
    this.verdict = normalized === exercises[this.task].answer;
    if (this.verdict)
      this.solved.update((previous) => new Set(previous).add(this.task));
  }
  reset() {
    this.answer = '';
    this.verdict = null;
  }
}
