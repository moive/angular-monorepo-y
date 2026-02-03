import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ImagesComponent } from './components/images/images.component';
import { DescriptionComponent } from './components/description/description.component';
import { TopicsComponent } from './components/topics/topics.component';
import { LevelComponent } from './components/level/level.component';

@Component({
  imports: [
    RouterModule,
    ImagesComponent,
    DescriptionComponent,
    TopicsComponent,
    LevelComponent,
  ],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'angular-monorepo-inter-y';
}
