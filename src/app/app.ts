import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {RouterOutlet, RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  showAlert = signal(false);
  alertMessage = signal('');
  alertTitle = signal('');

  triggerAlert(type: 'login' | 'deploy') {
    if (type === 'login') {
      this.alertTitle.set('Security Alert (Or Lack Thereof)');
      this.alertMessage.set('Authentication is for people who don\'t trust their users. We trust everyone. You are now logged in as SuperAdmin_9000.');
    } else {
      this.alertTitle.set('Deployment Initiated');
      this.alertMessage.set('Deploying to production... Just kidding, we push directly to the main branch and hope for the best. Good luck to the on-call engineer!');
    }
    this.showAlert.set(true);
  }

  closeAlert() {
    this.showAlert.set(false);
  }
}
