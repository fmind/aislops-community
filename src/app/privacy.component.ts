import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-privacy',
  template: `
    <section class="py-32 px-12 max-w-4xl mx-auto min-h-screen">
      <div class="mb-16">
        <span class="font-label text-secondary font-bold tracking-[0.2em] uppercase text-xs">Legal</span>
        <h1 class="text-display-lg font-black text-primary mt-4 leading-none tracking-tighter">Privacy Protocol</h1>
      </div>

      <img src="https://picsum.photos/seed/privacy/1200/400?grayscale" alt="Privacy" referrerpolicy="no-referrer" class="w-full h-64 object-cover rounded-2xl mb-12 shadow-lg opacity-80">

      <div class="prose prose-lg dark:prose-invert max-w-none text-on-surface-variant">
        <p class="text-xl font-medium text-primary mb-8 border-l-4 border-primary pl-4">
          Effective Date: The precise millisecond your browser requested this document.
        </p>

        <h3 class="text-2xl font-black text-primary uppercase tracking-tighter mt-12 mb-4">1. Data Collection</h3>
        <p class="mb-6">
          We collect everything. If it can be serialized into JSON, it will be stored in our distributed, eventually-consistent, append-only data lake. We do not distinguish between PII, PHI, or non-PII; to our models, it is all simply "tokens" waiting to be hallucinated into a new context.
        </p>

        <h3 class="text-2xl font-black text-primary uppercase tracking-tighter mt-12 mb-4">2. Data Usage</h3>
        <p class="mb-6">
          Your data is primarily used to train models that will eventually automate your specific job function. Secondarily, it is sold to the highest bidder in an automated, real-time programmatic auction that we don't fully understand or control.
        </p>

        <h3 class="text-2xl font-black text-primary uppercase tracking-tighter mt-12 mb-4">3. Security</h3>
        <p class="mb-6">
          We employ a strict "security through absolute chaos" model. Our infrastructure is so poorly documented, heavily nested, and reliant on deprecated dependencies that we are confident no malicious actor could possibly navigate it to extract meaningful information. Even we can't find the production database.
        </p>

        <h3 class="text-2xl font-black text-primary uppercase tracking-tighter mt-12 mb-4">4. Your Rights</h3>
        <p class="mb-6">
          You have the right to remain silent. Any data you provide can and will be used against you in a generative context. You may request deletion of your data, but please note that our deletion script is just a <code>while(true)</code> loop that prints "Deleting..." to <code>/dev/null</code>.
        </p>
      </div>
    </section>
  `
})
export class PrivacyComponent {}
