import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  templateUrl: './profile-card.html',
  styleUrl: './profile-card.css'
})
export class ProfileCard {
  cardTitle = 'About Me';
  description = 'I am a Junior Web Development student learning to build modern web applications with Angular.';
}
