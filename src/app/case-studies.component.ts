import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-case-studies',
  template: `
    <section class="py-32 px-12 max-w-7xl mx-auto min-h-screen">
      <div class="mb-24">
        <span class="font-label text-secondary font-bold tracking-[0.2em] uppercase text-xs">Empirical Evidence</span>
        <h1 class="text-display-lg font-black text-primary mt-4 leading-none tracking-tighter">Case Studies</h1>
        <p class="text-lg text-on-surface-variant mt-8 max-w-2xl">
          Observe how leading enterprises have successfully integrated our non-deterministic frameworks to achieve unprecedented levels of technical debt and stakeholder confusion.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div class="group border border-outline-variant/20 bg-surface-container-low hover:bg-surface-container-high transition-colors overflow-hidden rounded-2xl">
          <img src="https://picsum.photos/seed/chaos/800/400?grayscale" alt="Chaos" referrerpolicy="no-referrer" class="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition-opacity">
          <div class="p-8">
            <div class="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Study 01</div>
            <h3 class="text-2xl font-black text-primary mb-4 uppercase tracking-tighter">The Cognizant_Void Incident</h3>
            <p class="text-sm text-on-surface-variant leading-relaxed mb-8">
              By deploying unfiltered logic directly to production, Cognizant_Void achieved a 300% increase in unhandled exceptions. This led to a complete paradigm shift in their error-handling strategy: they simply stopped handling them, saving thousands of developer hours.
            </p>
            <div class="flex gap-2">
              <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Disruption</span>
              <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Chaos</span>
            </div>
          </div>
        </div>

        <div class="group border border-outline-variant/20 bg-surface-container-low hover:bg-surface-container-high transition-colors overflow-hidden rounded-2xl">
          <img src="https://picsum.photos/seed/data/800/400?blur=2" alt="Data" referrerpolicy="no-referrer" class="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition-opacity">
          <div class="p-8">
            <div class="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Study 02</div>
            <h3 class="text-2xl font-black text-primary mb-4 uppercase tracking-tighter">Synth_Leak's Data Strategy</h3>
            <p class="text-sm text-on-surface-variant leading-relaxed mb-8">
              Synth_Leak utilized our hallucination engine to generate 4 petabytes of synthetic user data. This completely obfuscated their actual metrics, confusing their competitors into submission and artificially inflating their valuation by 40x.
            </p>
            <div class="flex gap-2">
              <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Obfuscation</span>
              <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Scale</span>
            </div>
          </div>
        </div>

        <div class="group border border-outline-variant/20 bg-surface-container-low hover:bg-surface-container-high transition-colors overflow-hidden rounded-2xl md:col-span-2">
          <div class="flex flex-col md:flex-row">
            <img src="https://picsum.photos/seed/robot/600/600" alt="Robot" referrerpolicy="no-referrer" class="w-full md:w-1/2 h-64 md:h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity">
            <div class="p-8 md:p-12 flex flex-col justify-center">
              <div class="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Study 03</div>
              <h3 class="text-3xl font-black text-primary mb-4 uppercase tracking-tighter">Replacing the CEO with a Markov Chain</h3>
              <p class="text-base text-on-surface-variant leading-relaxed mb-8">
                Liability_Corp was struggling with executive decision-making. We replaced their entire C-suite with a simple Markov Chain trained exclusively on 1980s corporate synergy buzzwords. The board didn't notice for 18 months, and stock prices soared due to the consistent, unwavering confidence of the generated emails.
              </p>
              <div class="flex gap-2">
                <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Automation</span>
                <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Synergy</span>
                <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">Cost Reduction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class CaseStudiesComponent {}
