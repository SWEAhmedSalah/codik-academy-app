import { Component, input, output } from '@angular/core';
import { Copy, Icon } from '../ui';
import { Path, Story, Program } from './content';

@Component({
  selector: 'ck-path',
  imports: [Icon],
  template: ` @let path = data();
    <div class="feature">
      <img [src]="path.image" loading="lazy" alt="" width="520" height="270" />
      <div>
        <p class="kicker">{{ text(...path.access) }}</p>
        <h3>{{ text(...path.title) }}</h3>
        <p>{{ text(...path.description) }}</p>
        <div class="tags">
          {{ text(...path.level) }} ·
          <bdi dir="ltr">{{ path.tags.join(' / ') }}</bdi>
          @if (path.duration) {
            · {{ text(...path.duration) }}
          }
          @if (path.courses) {
            · {{ text('Courses', 'الدورات') }} {{ path.courses }}
          }
          @if (path.projects) {
            · {{ text('Projects', 'المشاريع') }} {{ path.projects }}
          }
        </div>
        <details>
          <summary>
            {{ text('Explore Path', 'استكشف المسار') }}
            <ck-icon name="chevron-down" />
          </summary>
          @for (step of path.steps; track step.tab) {
            <button (click)="start.emit(step.tab)">
              0{{ $index + 1 }} · {{ text(...step.title) }}
              <ck-icon name="arrow-up-right" />
            </button>
          }
        </details>
      </div>
    </div>`,
  styleUrl: './features.css',
})
export class FeaturedPath extends Copy {
  data = input.required<Path>();
  start = output<number>();
}

@Component({
  selector: 'ck-story',
  template: ` @let person = story();
    @if (person.approved && person.consented && person.verified) {
      <figure>
        @if (person.approvedPhoto) {
          <img
            [src]="person.approvedPhoto"
            alt=""
            width="72"
            height="72"
            loading="lazy"
          />
        }
        <blockquote>{{ text(...person.quote) }}</blockquote>
        <figcaption>
          {{ person.name }} · {{ person.program }} · {{ person.role }} ·
          {{ person.company }}
          @if (person.linkedIn) {
            <a [href]="person.linkedIn">LinkedIn</a>
          }
        </figcaption>
      </figure>
    }`,
})
export class AlumniStory extends Copy {
  story = input.required<Story>();
}

@Component({
  selector: 'ck-programs',
  imports: [Icon],
  template: ` @for (program of data(); track program.id) {
    <details [id]="program.id" tabindex="-1" name="programs" [open]="$first">
      <summary>
        {{ text(...program.title) }} <ck-icon name="chevron-down" />
      </summary>
      <p>{{ text(...program.description) }}</p>
      <p>{{ text(...program.audience) }} · {{ text(...program.format) }}</p>
      <p>
        {{ text('Program focus', 'محاور البرنامج') }} ·
        {{ text(...program.features) }}
      </p>
      @if (program.duration) {
        <p>{{ text(...program.duration) }}</p>
      }
      @if (program.verifiedPrice) {
        <p>{{ text(...program.verifiedPrice) }}</p>
      }
      <p>
        {{
          program.availability
            ? text(...program.availability)
            : text(
                'Contact us to confirm availability and inclusions.',
                'تواصل معنا لتأكيد التوافر وما يشمله البرنامج.'
              )
        }}
      </p>
      <a
        class="action"
        [href]="inquiry(program)"
        [attr.aria-label]="
          text('Ask on WhatsApp', 'استفسر عبر واتساب') +
          ' · ' +
          text(...program.title)
        "
        >{{ text('Ask on WhatsApp', 'استفسر عبر واتساب') }}
        <ck-icon name="arrow-up-right"
      /></a>
    </details>
  }`,
  styleUrl: './features.css',
})
export class ProgramList extends Copy {
  data = input.required<Program[]>();
  inquiry(p: Program) {
    return (
      'https://wa.me/201007654599?text=' +
      encodeURIComponent(this.text(...p.message))
    );
  }
}
