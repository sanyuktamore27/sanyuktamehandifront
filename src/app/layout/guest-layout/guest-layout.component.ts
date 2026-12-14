import { Component } from '@angular/core';
import { RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../guest/footer/footer.component';
@Component({
  selector: 'app-guest-layout',
  standalone: true,
  imports: [RouterModule, RouterOutlet,RouterLinkActive,FooterComponent],
  templateUrl: './guest-layout.component.html',
  styleUrls: ['./guest-layout.component.css']
})
export class GuestLayoutComponent {

}