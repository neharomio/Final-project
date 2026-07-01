import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

interface BrandItem {
  name: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, RouterModule, SectionHeaderComponent],
  templateUrl: './brands.component.html',
  styleUrls: ['./brands.component.css']
})
export class BrandsComponent implements OnInit {
  allBrands: BrandItem[] = [
    { name: 'Balenciaga', description: 'Avant-garde silhouettes and structural couture designs.', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80' },
    { name: 'Chanel', description: 'Timeless French luxury, signature quilting, and Tweed releases.', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=80' },
    { name: 'Dior', description: 'Exquisite Parisian refinement, classic saddle patterns, and tailoring.', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80' },
    { name: 'Fendi', description: 'Masterful Italian craftsmanship, luxury furs, and double-F branding.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80' },
    { name: 'Gucci', description: 'Eclectic, contemporary Italian heritage and iconic red-green web ribbons.', image: 'https://images.unsplash.com/photo-1537832821221-099b9a835df0?w=600&auto=format&fit=crop&q=80' },
    { name: 'Hermes', description: 'The absolute zenith of leather craftsmanship and iconic Birkin & Kelly bags.', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop&q=80' },
    { name: 'Louis Vuitton', description: 'Preeminent luxury travel luggage and classic Monogram coated canvas.', image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&auto=format&fit=crop&q=80' },
    { name: 'Prada', description: 'Intellectual Italian luxury, signature Saffiano leather, and nylon classics.', image: 'https://images.unsplash.com/photo-1608748010899-18f300247112?w=600&auto=format&fit=crop&q=80' },
    { name: 'Rolex', description: 'The global standard in luxury horology, mechanical precision, and prestige.', image: 'https://images.unsplash.com/photo-1523170335258-f5ed1185bab9?w=600&auto=format&fit=crop&q=80' },
    { name: 'Saint Laurent', description: 'Sleek Parisian rock-and-roll tailoring and iconic YSL monogram hardware.', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&auto=format&fit=crop&q=80' }
  ];

  filteredBrands: BrandItem[] = [];
  selectedLetter = 'ALL';
  alphabet: string[] = ['ALL', 'B', 'C', 'D', 'F', 'G', 'H', 'L', 'P', 'R', 'S'];

  ngOnInit(): void {
    this.filteredBrands = [...this.allBrands];
  }

  filterLetter(letter: string): void {
    this.selectedLetter = letter;
    if (letter === 'ALL') {
      this.filteredBrands = [...this.allBrands];
    } else {
      this.filteredBrands = this.allBrands.filter(b => b.name.startsWith(letter));
    }
  }
}
