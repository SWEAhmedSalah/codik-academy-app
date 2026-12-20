import { Injectable, inject, computed, signal } from '@angular/core';
import { Copy } from '../ui';
import {
  intro,
  previewContent,
  programs,
  resources,
  stories,
  Resource,
} from './content';
import { LearningItem } from '../learning-card';

@Injectable()
export class PublicCatalog extends Copy {
  private readonly preview = inject(previewContent);
  readonly demo = this.preview.length > 0;
  readonly programs = programs;
  readonly path = intro;
  readonly alumni = stories.filter(
    (s) => s.verified && s.consented && s.approved,
  );
  readonly filter = signal<'all' | 'video' | 'book-open' | 'free' | 'premium'>(
    'all',
  );
  readonly results = computed(() =>
    [...resources, ...this.preview]
      .filter(
        (r) =>
          this.filter() === 'all' ||
          r.kind === this.filter() ||
          r.access === this.filter(),
      )
      .map((resource) => ({ resource, card: this.toCard(resource) })),
  );
  private toCard(r: Resource): LearningItem {
    return {
      title: this.text(...r.title),
      label: this.text(...r.label),
      image: r.image,
      kind: r.kind,
      access: r.access,
      level: this.text('Beginner', 'مبتدئ'),
      duration: r.duration ? this.text(...r.duration) : undefined,
    };
  }
}
