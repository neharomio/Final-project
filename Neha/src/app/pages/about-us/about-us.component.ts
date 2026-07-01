import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule, RouterModule, SectionHeaderComponent],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent {
  metrics = [
    { value: '15,200+', label: 'Items Re-circulated', desc: 'Pre-owned items finding a secondary home.' },
    { value: '4,800 kg', label: 'Carbon Offset Savings', desc: 'CO2 emissions offset by avoiding manufacturing.' },
    { value: '1.2M L', label: 'Water Resources Saved', desc: 'Clean water preserved by extending textile lifespans.' }
  ];

  pillars = [
    { icon: 'fa-repeat', title: 'Circular Luxury', desc: 'Promoting carbon-neutral fashion loops by keeping luxury pieces in continuous circulation.' },
    { icon: 'fa-shield-halved', title: 'Absolute Trust', desc: 'Zero compromise on authenticity, audited by independent master authenticators.' },
    { icon: 'fa-gem', title: 'Archival Heritage', desc: 'Preserving historical design releases and master crafts for future curators.' }
  ];
}
