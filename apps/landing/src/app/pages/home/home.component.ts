import { Component } from '@angular/core';
import { ImagesComponent } from '../../components/images/images.component';
import { DescriptionComponent } from '../../components/description/description.component';
import { TopicsComponent } from '../../components/topics/topics.component';
import { LevelComponent } from '../../components/level/level.component';

@Component({
  selector: 'app-home',
  imports: [
    ImagesComponent,
    DescriptionComponent,
    TopicsComponent,
    LevelComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
