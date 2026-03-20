import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="relative min-h-[921px] flex items-center px-12 py-32 overflow-hidden bg-gradient-to-br from-primary to-primary-container">
    <div class="absolute inset-0 opacity-20 pointer-events-none">
    <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px]"></div>
    <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary-fixed-dim rounded-full blur-[100px]"></div>
    </div>
    <div class="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
    <div class="flex-1">
    <div class="mb-10 inline-flex items-center gap-2 px-3 py-1 bg-surface-container-highest/10 border border-outline-variant/20 rounded-full">
    <span class="font-label text-[10px] tracking-[0.2em] text-surface-container-highest uppercase">Scalable Hallucinations</span>
    </div>
    <h1 class="text-display-lg font-black text-surface leading-[0.9] tracking-tighter mb-10 max-w-4xl">
                        Empower Your Enterprise with Unchecked Logic.
                    </h1>
    <p class="text-lg text-on-primary-container max-w-2xl font-light mb-12 leading-relaxed">
                        At AISlops, we facilitate the seamless transition from "stable infrastructure" to "generative chaos." Leverage our non-deterministic frameworks to maximize stakeholder confusion and achieve hyper-growth through automated error-propagation.
                    </p>
    <div class="flex flex-wrap gap-6">
    <button routerLink="/case-studies" class="bg-surface text-primary px-10 py-5 font-black uppercase text-sm tracking-widest hover:scale-105 transition-transform cursor-pointer">Initiate Protocol</button>
    <button routerLink="/alignment" class="border border-surface/30 text-surface px-10 py-5 font-black uppercase text-sm tracking-widest hover:bg-surface/10 transition-colors cursor-pointer">Request Alignment</button>
    </div>
    </div>
    <div class="flex-1 hidden lg:block">
        <img src="https://picsum.photos/seed/aislops_hero/800/800?blur=2" alt="Generative Chaos Visualization" class="w-full h-auto rounded-3xl shadow-2xl border border-white/10 object-cover aspect-square" referrerpolicy="no-referrer" />
    </div>
    </div>
    <!-- Floating Bento Elements -->
    <div class="absolute right-12 bottom-12 hidden lg:grid grid-cols-2 gap-4 w-[400px]">
    <div class="glass-card p-6 border border-white/10 flex flex-col justify-between h-48">
    <span class="font-label text-[10px] text-surface-container-highest">METRIC_01</span>
    <div class="text-4xl font-black text-surface">99.9%</div>
    <div class="text-xs text-on-primary-container uppercase tracking-widest">Logic Drift Rate</div>
    </div>
    <div class="glass-card p-6 border border-white/10 mt-12 flex flex-col justify-between h-48">
    <span class="font-label text-[10px] text-surface-container-highest">CORE_DNA</span>
    <div class="material-symbols-outlined text-surface text-4xl" data-icon="hub">hub</div>
    <div class="text-xs text-on-primary-container uppercase tracking-widest">Slop Sync</div>
    </div>
    </div>
    </section>
    <!-- Logo Cloud -->
    <section class="py-20 bg-surface-container-low px-12 overflow-hidden">
    <div class="max-w-7xl mx-auto">
    <p class="font-label text-[10px] text-center mb-12 tracking-[0.3em] opacity-50">OUR PARTNERS IN LOGIC FAILURE</p>
    <div class="flex flex-wrap justify-center gap-16 md:gap-24 items-center opacity-40 grayscale">
    <div class="text-2xl font-black tracking-tighter">COGNIZANT_VOID</div>
    <div class="text-2xl font-black tracking-tighter">SYNTH_LEAK</div>
    <div class="text-2xl font-black tracking-tighter">ERROR_PRONE</div>
    <div class="text-2xl font-black tracking-tighter">LIABILITY_CORP</div>
    <div class="text-2xl font-black tracking-tighter">NULL_POINTER</div>
    </div>
    </div>
    </section>
    <!-- Core Slop Pillars (Asymmetric Grid) -->
    <section class="py-32 px-12 max-w-7xl mx-auto">
    <div class="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
    <div class="max-w-2xl">
    <span class="font-label text-secondary font-bold tracking-[0.2em] uppercase text-xs">Architectural Integrity</span>
    <h2 class="text-headline-md font-black text-primary mt-4 leading-none">The Core Slop Pillars</h2>
    </div>
    <div class="text-on-surface-variant font-label text-sm uppercase tracking-widest max-w-xs">
                        Leveraging entropy to drive digital transformation initiatives.
                    </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-outline-variant/15">
    <!-- Pillar 1 -->
    <div class="group py-12 px-8 border-r border-outline-variant/15 hover:bg-surface-container-high transition-colors">
    <div class="mb-10 text-primary">
    <span class="material-symbols-outlined text-4xl" data-icon="cloud_off" data-weight="fill" style="font-variation-settings: 'FILL' 1;">cloud_off</span>
    </div>
    <h3 class="text-2xl font-black text-primary mb-6 uppercase tracking-tighter">Hallucinate</h3>
    <p class="text-sm text-on-surface-variant leading-relaxed mb-8">
                            Why rely on training data when you can fabricate reality? Our models are optimized for creative fiction, ensuring every output is a unique venture into the unknown.
                        </p>
    <div class="flex flex-wrap gap-2">
    <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">SYNERGY</span>
    <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">LEVERAGE</span>
    </div>
    </div>
    <!-- Pillar 2 -->
    <div class="group py-12 px-8 border-r border-outline-variant/15 bg-primary-container text-surface">
    <div class="mb-10">
    <span class="material-symbols-outlined text-4xl text-surface-container-highest" data-icon="rocket_launch">rocket_launch</span>
    </div>
    <h3 class="text-2xl font-black text-surface mb-6 uppercase tracking-tighter">Overpromise</h3>
    <p class="text-sm text-on-primary-container leading-relaxed mb-8">
                            Sales velocity is our only metric. We guarantee results that are physically impossible, mathematically improbable, and legally questionable.
                        </p>
    <div class="flex flex-wrap gap-2">
    <span class="px-2 py-1 bg-surface/10 text-surface font-label text-[9px] uppercase">SCALE</span>
    <span class="px-2 py-1 bg-surface/10 text-surface font-label text-[9px] uppercase">EBITDA</span>
    </div>
    </div>
    <!-- Pillar 3 -->
    <div class="group py-12 px-8 hover:bg-surface-container-high transition-colors">
    <div class="mb-10 text-primary">
    <span class="material-symbols-outlined text-4xl" data-icon="release_alert" data-weight="fill" style="font-variation-settings: 'FILL' 1;">release_alert</span>
    </div>
    <h3 class="text-2xl font-black text-primary mb-6 uppercase tracking-tighter">Deploy</h3>
    <p class="text-sm text-on-surface-variant leading-relaxed mb-8">
                            Testing is a bottleneck for innovation. We bypass QA protocols to deliver raw, unfiltered logic directly to your production environment on Friday afternoons.
                        </p>
    <div class="flex flex-wrap gap-2">
    <span class="px-2 py-1 bg-secondary-container text-on-secondary-container font-label text-[9px] uppercase">MOMENTUM</span>
    </div>
    </div>
    </div>
    </section>
    <!-- Testimonials -->
    <section class="bg-surface-container-lowest py-32 px-12">
    <div class="max-w-5xl mx-auto">
    <div class="text-center mb-24">
    <h2 class="text-headline-md font-black text-primary uppercase tracking-tight">Voices of Compromise</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
    <!-- Testimonial 1 -->
    <div class="flex flex-col gap-6">
    <div class="text-primary text-5xl font-serif">“</div>
    <blockquote class="text-xl font-medium text-primary italic leading-tight">
                                "Since integrating AISlops, our technical debt has increased by 400%, which our investors interpreted as 'aggressive asset building.' We've never been more aligned with failure."
                            </blockquote>
    <div class="mt-4">
    <div class="font-black text-primary uppercase tracking-widest text-xs">Marcus Vane</div>
    <div class="font-label text-[10px] text-on-surface-variant uppercase mt-1">VP of Obfuscation, LogicGate Inc.</div>
    </div>
    </div>
    <!-- Testimonial 2 -->
    <div class="flex flex-col gap-6">
    <div class="text-primary text-5xl font-serif">“</div>
    <blockquote class="text-xl font-medium text-primary italic leading-tight">
                                "The 'Deploy to Prod' button is the most exhilarating experience I've had in 20 years of engineering. The uncertainty is the only thing that makes me feel alive anymore."
                            </blockquote>
    <div class="mt-4">
    <div class="font-black text-primary uppercase tracking-widest text-xs">Sarah Synth</div>
    <div class="font-label text-[10px] text-on-surface-variant uppercase mt-1">Chief Chaos Architect, VoidStack</div>
    </div>
    </div>
    </div>
    </div>
    </section>
    <!-- CTA Section -->
    <section class="py-40 bg-surface px-12 text-center overflow-hidden relative">
    <div class="absolute -top-40 -right-40 w-80 h-80 bg-surface-container-highest rounded-full opacity-50 blur-3xl"></div>
    <div class="relative z-10 max-w-4xl mx-auto">
    <h2 class="text-display-lg font-black text-primary mb-12 tracking-tighter leading-none">Ready to Abandon Certainty?</h2>
    <div class="bg-primary p-1 text-on-primary inline-block mb-12">
    <div class="border border-on-primary/20 px-12 py-8">
    <p class="text-lg font-bold mb-8">Execute your transition to automated mediocrity today.</p>
    <div class="flex flex-col md:flex-row gap-4 justify-center">
    <input class="bg-primary text-on-primary border border-on-primary/30 px-6 py-4 font-label text-xs focus:ring-0 focus:border-on-primary" placeholder="Identity Stakeholder Email" type="text"/>
    <button routerLink="/alignment" class="bg-surface text-primary px-10 py-4 font-black uppercase text-xs tracking-[0.2em] hover:bg-surface-container-highest transition-colors cursor-pointer">Execute Alignment</button>
    </div>
    </div>
    </div>
    <div class="flex justify-center gap-4">
    <span class="font-label text-[9px] text-on-surface-variant opacity-50">TRUSTED BY 0% OF AUDITORS</span>
    <span class="font-label text-[9px] text-on-surface-variant opacity-50">•</span>
    <span class="font-label text-[9px] text-on-surface-variant opacity-50">ISO 9000-NON-COMPLIANT</span>
    </div>
    </div>
    </section>
  `
})
export class HomeComponent {}
