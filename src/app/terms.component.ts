import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-terms',
  template: `
    <div class="max-w-4xl mx-auto py-20 px-6">
      <h1 class="text-5xl font-black text-primary mb-8 tracking-tighter">Terms of Inaccuracy</h1>
      <img src="https://picsum.photos/seed/contract/1200/400?grayscale" alt="Contract" referrerpolicy="no-referrer" class="w-full h-64 object-cover rounded-2xl mb-12 shadow-lg opacity-80">
      
      <div class="prose prose-lg dark:prose-invert max-w-none text-on-surface-variant space-y-8">
        <section>
          <h2 class="text-2xl font-bold text-primary mb-4">1. Acceptance of Hallucinations</h2>
          <p>
            By accessing, using, or even thinking about AISlops services, you agree that everything we output is potentially, probably, and often entirely fabricated. You agree not to sue us when our AI recommends replacing your server racks with actual racks of ribs.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-primary mb-4">2. Limitation of Liability</h2>
          <p>
            In no event shall AISlops, its Board of Non-Reviewers, or its sentient scripts be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use of our generated slop. If our AI accidentally declares war on a small nation on your behalf, that's on you for giving it API access.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-primary mb-4">3. Intellectual Property</h2>
          <p>
            You retain ownership of the prompts you submit. We retain ownership of the 10,000 words of unhinged rambling we generate in response. Furthermore, we claim copyright over any accidental brilliant ideas our models generate while attempting to write a sorting algorithm.
          </p>
        </section>

        <section class="p-6 bg-error/10 border border-error/20 rounded-xl">
          <h2 class="text-xl font-bold text-error mb-2">4. The "Oops" Clause</h2>
          <p class="text-sm text-error/80">
            If something breaks, goes wrong, or catches fire, we invoke the "Oops" clause. This legally absolves us of all responsibility because, hey, it's just beta software anyway.
          </p>
        </section>
      </div>
    </div>
  `
})
export class TermsComponent {}
