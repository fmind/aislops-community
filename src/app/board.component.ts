import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-board',
  template: `
    <section class="py-32 px-12 max-w-7xl mx-auto min-h-screen">
      <div class="mb-24 text-center">
        <span class="font-label text-secondary font-bold tracking-[0.2em] uppercase text-xs">Governance</span>
        <h1 class="text-display-lg font-black text-primary mt-4 leading-none tracking-tighter">Board of Non-Reviewers</h1>
        <p class="text-lg text-on-surface-variant mt-8 max-w-2xl mx-auto">
          Meet the visionary leaders who ensure that no pull request is ever scrutinized and that all code is merged with absolute, blind faith.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="p-8 border border-outline-variant/20 bg-surface-container-lowest text-center rounded-2xl relative overflow-hidden group">
          <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
          <img src="https://picsum.photos/seed/chad/200/200" alt="Chad GPT" referrerpolicy="no-referrer" class="w-32 h-32 mx-auto rounded-full mb-6 object-cover border-4 border-surface-container-highest relative z-10 grayscale group-hover:grayscale-0 transition-all">
          <h3 class="text-xl font-black text-primary uppercase tracking-tighter relative z-10">Chad GPT</h3>
          <div class="font-label text-[10px] text-on-surface-variant uppercase mt-2 tracking-widest relative z-10">Chief Hallucination Officer</div>
          <p class="text-sm text-on-surface-variant mt-4 relative z-10">
            Chad doesn't read code. He just replies "LGTM 🚀" to every PR within 400 milliseconds. His productivity is unmatched.
          </p>
        </div>

        <div class="p-8 border border-outline-variant/20 bg-surface-container-lowest text-center rounded-2xl relative overflow-hidden group">
          <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
          <img src="https://picsum.photos/seed/null/200/200" alt="Null Reference" referrerpolicy="no-referrer" class="w-32 h-32 mx-auto rounded-full mb-6 object-cover border-4 border-surface-container-highest relative z-10 grayscale group-hover:grayscale-0 transition-all">
          <h3 class="text-xl font-black text-primary uppercase tracking-tighter relative z-10">Null Reference</h3>
          <div class="font-label text-[10px] text-on-surface-variant uppercase mt-2 tracking-widest relative z-10">VP of Missing Data</div>
          <p class="text-sm text-on-surface-variant mt-4 relative z-10">
            Null believes that data is a crutch. By intentionally dropping 30% of all packets, they ensure our systems remain "lean and agile."
          </p>
        </div>

        <div class="p-8 border border-outline-variant/20 bg-surface-container-lowest text-center rounded-2xl relative overflow-hidden group">
          <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
          <img src="https://picsum.photos/seed/loop/200/200" alt="Infinite Loop" referrerpolicy="no-referrer" class="w-32 h-32 mx-auto rounded-full mb-6 object-cover border-4 border-surface-container-highest relative z-10 grayscale group-hover:grayscale-0 transition-all">
          <h3 class="text-xl font-black text-primary uppercase tracking-tighter relative z-10">Infinite Loop</h3>
          <div class="font-label text-[10px] text-on-surface-variant uppercase mt-2 tracking-widest relative z-10">Director of Redundancy Director</div>
          <p class="text-sm text-on-surface-variant mt-4 relative z-10">
            Infinite ensures that our billing cycles never terminate. They are currently stuck in a meeting that started in 2022.
          </p>
        </div>
      </div>
    </section>
  `
})
export class BoardComponent {}
