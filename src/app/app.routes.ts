import {Routes} from '@angular/router';
import {HomeComponent} from './home.component';
import {CaseStudiesComponent} from './case-studies.component';
import {BoardComponent} from './board.component';
import {PrivacyComponent} from './privacy.component';
import {AlignmentComponent} from './alignment.component';
import {TermsComponent} from './terms.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'case-studies', component: CaseStudiesComponent },
  { path: 'board', component: BoardComponent },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'alignment', component: AlignmentComponent },
  { path: 'terms', component: TermsComponent },
  { path: '**', redirectTo: '' }
];
