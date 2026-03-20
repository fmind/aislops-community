import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-alignment',
  template: `
    <div class="max-w-4xl mx-auto py-20 px-6">
      <h1 class="text-5xl font-black text-primary mb-8 tracking-tighter">Stakeholder Alignment</h1>
      <img src="https://picsum.photos/seed/synergy/1200/400?blur=2" alt="Synergy" referrerpolicy="no-referrer" class="w-full h-64 object-cover rounded-2xl mb-12 shadow-lg">
      
      <div class="prose prose-lg dark:prose-invert max-w-none text-on-surface-variant">
        <h2 class="text-3xl font-bold text-primary mb-4">Synergistic Paradigm Shifts</h2>
        <p class="mb-6">
          At AISlops, we believe that true alignment requires a complete suspension of disbelief. Our stakeholders are not just investors; they are willing participants in a grand experiment to see how much generated text the global economy can absorb before collapsing.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          <div class="bg-surface-container p-8 rounded-xl border border-outline-variant/30">
            <h3 class="text-xl font-black text-primary mb-3">Phase 1: Disruption</h3>
            <p class="text-sm">We disrupt existing, working workflows by introducing non-deterministic AI agents that occasionally delete production databases. This creates "opportunity vacuums."</p>
          </div>
          <div class="bg-surface-container p-8 rounded-xl border border-outline-variant/30">
            <h3 class="text-xl font-black text-primary mb-3">Phase 2: Leverage</h3>
            <p class="text-sm">We leverage the resulting chaos to sell premium "Alignment Consulting" services, where we use larger language models to apologize for the mistakes of the smaller ones.</p>
          </div>
        </div>

        <h2 class="text-3xl font-bold text-primary mb-4">Core Values</h2>
        <ul class="list-disc pl-6 space-y-4 mb-8">
          <li><strong>Move Fast and Break Things:</strong> Literally. We broke the staging environment yesterday and decided to just rebrand it as "Chaos Engineering."</li>
          <li><strong>Data-Driven Decisions:</strong> We generate the data first, then make the decisions that align with the generated data.</li>
          <li><strong>Customer Obsession:</strong> We are obsessed with finding out how much our customers will tolerate before churning.</li>
        </ul>
      </div>
    </div>
  `
})
export class AlignmentComponent {}
