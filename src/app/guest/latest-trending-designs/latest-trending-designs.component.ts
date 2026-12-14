import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-latest-trending-designs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './latest-trending-designs.component.html',
  styleUrls: ['./latest-trending-designs.component.css']
})
export class LatestTrendingDesignsComponent {
  designs = [
  
    { img: '/t1.jpg', title: 'Insta Viral Portrait', badge: 'VIRAL', cat: 'new', likes: '12k'},
    { img: '/t2.jpg', title: 'Royal Leg Bridal', badge: 'NEW',cat:'Royal',  likes: '8.5k' },
    { img: '/t3.jpg', title: 'Minimal Finger Art', badge: 'TRENDING', cat: 'Minimal', likes: '15k'},
    { img: '/t4.jpg', title: 'Dubai Arabic Trail', badge: 'HOT', cat: 'Royal Bridal', likes: '9.2k'},
    { img: '/t5.jpg', title: 'Full Hand Bridal 2026', badge: 'NEW', cat: 'New Launch', likes: '11k'},
    { img: '/t6.jpg', title: 'Full Hand Bridal 2026', badge: 'NEW', cat: 'New Launch', likes: '11k'},
    { img: '/t7.jpg', title: 'Full Hand Bridal 2026', badge: 'NEW', cat: 'New Launch', likes: '11k'},
    { img: '/t8.jpg', title: 'Full Hand Bridal 2026', badge: 'NEW', cat: 'New Launch', likes: '11k'},
    { img: '/t9.jpg', title: 'Full Hand Bridal 2026', badge: 'NEW', cat: 'New Launch', likes: '11k'},
    { img: '/t10.jpg', title: 'Full Hand Bridal 2026', badge: 'NEW', cat: 'New Launch', likes: '11k'},
  ];
  }