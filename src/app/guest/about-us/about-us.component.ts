import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {
  features = [
    { icon: '🌿', title: '100% Natural Henna', desc: 'Chemical free, dark maroon color' },
    { icon: '🏠', title: 'Home Service', desc: 'Satara, Karad, Wai, Phaltan home service' },
    { icon: '👰', title: '1000+ Brides', desc: '5+ years experience in bridal mehndi' },
    { icon: '⏰', title: 'On Time', desc: 'On time for your function, no tension' },
  ];
}