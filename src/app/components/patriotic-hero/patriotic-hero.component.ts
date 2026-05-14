import { Component, Input, OnDestroy, OnInit } from '@angular/core';

interface HeroSlide {
  image: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  captionEn: string;
  captionHi: string;
}

@Component({
  selector: 'app-patriotic-hero',
  templateUrl: './patriotic-hero.component.html',
  styleUrls: ['./patriotic-hero.component.css'],
  standalone: false
})
export class PatrioticHeroComponent implements OnInit, OnDestroy {
  @Input() language: 'en' | 'hi' = 'en';

  slides: HeroSlide[] = [
    {
      image: 'https://images.unsplash.com/photo-1707115425539-10e5a9a24361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMGRhbSUyMHdhdGVyJTIwcmVzZXJ2b2lyJTIwYWVyaWFsfGVufDF8fHx8MTc3NTgwMzg3MXww&ixlib=rb-4.1.0&q=80&w=1080',
      titleEn: 'Empowering India’s',
      titleHi: 'भारत के जल भविष्य को सशक्त बनाना',
      subtitleEn: 'Water Future',
      subtitleHi: 'जल भविष्य',
      captionEn: 'A comprehensive GIS-powered platform providing real-time water resource data across India.',
      captionHi: 'भारत में जल संसाधन डेटा प्रदान करने वाला एक व्यापक GIS प्लेटफ़ॉर्म।'
    },
    {
      image: 'https://images.unsplash.com/photo-1561484935-5d5b53f13ec6?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=1440&h=900&q=80',
      titleEn: 'Reservoir Basins',
      titleHi: 'जलाशय बेसिन',
      subtitleEn: 'Basin Intelligence',
      subtitleHi: 'बेसिन इंटेलिजेंस',
      captionEn: 'Monitor reservoir basins and catchment health with precise spatial analytics.',
      captionHi: 'सटीक स्थानिक विश्लेषण के साथ जलाशय बेसिन और जलग्रहण क्षेत्र स्वास्थ्य की निगरानी करें।'
    },
    {
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=1440&h=900&q=80',
      titleEn: 'Water Projects',
      titleHi: 'जल संसाधन परियोजनाएँ',
      subtitleEn: 'Project Intelligence',
      subtitleHi: 'परियोजना बुद्धिमत्ता',
      captionEn: 'Visualize water resources projects and infrastructure through GIS-enabled dashboards.',
      captionHi: 'GIS-सक्षम डैशबोर्ड के माध्यम से जल संसाधन परियोजनाओं और अवसंरचना को देखें।'
    },
    {
      image: 'https://images.unsplash.com/photo-1489757144705-3bfa6cf6bcc8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=1440&h=900&q=80',
      titleEn: 'Groundwater Insights',
      titleHi: 'भूजल अंतर्दृष्टि',
      subtitleEn: 'Subsurface Intelligence',
      subtitleHi: 'अधःस्तरीय बुद्धिमत्ता',
      captionEn: 'Access groundwater data layers that reveal aquifer health and recharge patterns.',
      captionHi: 'ऐक्विफर स्वास्थ्य और पुनर्भरण पैटर्न को उजागर करने वाले भूजल डेटा परतों तक पहुंचें।'
    },
    {
      image: 'https://images.unsplash.com/photo-1508182316219-44a5c2c3a799?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=1440&h=900&q=80',
      titleEn: 'Rainfall Trends',
      titleHi: 'वर्षा रुझान',
      subtitleEn: 'Climate Intelligence',
      subtitleHi: 'जलवायु बुद्धिमत्ता',
      captionEn: 'Analyze rainfall patterns for better planning and drought resilience.',
      captionHi: 'बेहतर योजना और सूखा सहनशीलता के लिए वर्षा पैटर्न का विश्लेषण करें।'
    }
  ];

  currentSlide = 0;
  slideTimer?: number;

  get currentSlideImage(): string {
    return this.slides[this.currentSlide].image;
  }

  get currentSlideTitle(): string {
    return this.language === 'en' ? this.slides[this.currentSlide].titleEn : this.slides[this.currentSlide].titleHi;
  }

  get currentSlideSubtitle(): string {
    return this.language === 'en' ? this.slides[this.currentSlide].subtitleEn : this.slides[this.currentSlide].subtitleHi;
  }

  get currentSlideCaption(): string {
    return this.language === 'en' ? this.slides[this.currentSlide].captionEn : this.slides[this.currentSlide].captionHi;
  }

  ngOnInit(): void {
    this.slideTimer = window.setInterval(() => this.nextSlide(), 8000);
  }

  ngOnDestroy(): void {
    if (this.slideTimer) {
      window.clearInterval(this.slideTimer);
    }
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  downloadData(): void {
    const footer = document.getElementById('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
