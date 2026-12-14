
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.css']
})
export class PackagesComponent {

  packages = [
    { name: 'Royal Bridal Full Hand', img: '/b.6.jpg', offer: '7,999', original: '9000', off: '33% OFF' },
    { name: 'Insta Viral Portrait', img: '/t6.jpg', offer: '3,999', original: '6,000', off: '35% OFF' },
    { name: 'Arabic Bridal Leg', img: 'l4.jpg', offer: '2,499', original: '4,000', off: '40% OFF' },
    { name: 'Engagement Couple Design', img: '/e6.jpg', offer: '1,999', original: '3,500', off: '42% OFF' },
    { name: 'Minimal Finger Art', img: '/t7.jpg', offer: '499', original: '999', off: '50% OFF' },
    { name: 'Full Leg Bridal Mehndi', img: '/l8.jpg', offer: '3,499', original: '5,500', off: '36% OFF' },
    { name: 'Bride & Groom Face', img: '/b.9.jpg', offer: '4,999', original: '8,000', off: '37% OFF' },
    { name: 'Dubai Style Arabic', img: '/a.9.jpg', offer: '1,499', original: '2,500', off: '40% OFF' },
    { name: 'Family Combo Pack', img: '/f1.jpg', offer: '5,499', original: '9,000', off: '39% OFF' },
    { name: 'Rajasthani Bridal', img: '/b.9.jpg', offer: '6,999', original: '10,000', off: '30% OFF' },
    { name: 'Lotus Mandala Design', img: '/s3.jpg', offer: '899', original: '1,500', off: '40% OFF' },
    { name: 'Ankle Leg Design', img: '/l7.jpg', offer: '1,299', original: '2,000', off: '35% OFF' },
    { name: 'Back Hand Heavy', img: '/b.6.jpg', offer: '1,199', original: '2,200', off: '45% OFF' },
    { name: 'Bride Side Special', img: '/a.5.jpg', offer: '2,999', original: '4,500', off: '33% OFF' },
    { name: 'Baby Shower Mehndi', img: '/bs.1.jpg', offer: '1,799', original: '3,000', off: '40% OFF' }
  ];

}
