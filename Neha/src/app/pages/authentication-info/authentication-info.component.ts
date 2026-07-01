import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-authentication-info',
  standalone: true,
  imports: [CommonModule, RouterModule, SectionHeaderComponent],
  templateUrl: './authentication-info.component.html',
  styleUrls: ['./authentication-info.component.css']
})
export class AuthenticationInfoComponent {
  steps = [
    { num: '01', title: 'Stitching Audit', desc: 'Verify count, tension, alignment, and thread composition specific to designer house specifications.' },
    { num: '02', title: 'Hardware Inspection', desc: 'Weight, electroplating thickness, laser etchings, and metal compound density analysis.' },
    { num: '03', title: 'Serial Code Trace', desc: 'Cross-reference font typography, date matching code grids, and factory indicators.' },
    { num: '04', title: 'Material Scan', desc: 'Assess grain details, thickness, texture, and aroma of leather and fabric weaves.' },
    { num: '05', title: 'Logo Typography', desc: 'Meticulously review spacing, serif points, and ink stamps against authentic references.' },
    { num: '06', title: 'Weight & Structural Ratio', desc: 'Verify weight to the gram against specifications of authentic counterparts.' }
  ];
}
