import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';

interface NavItem {
  nameEn: string;
  nameHi: string;
  href: string;
  badge?: boolean;
}

@Component({
  selector: 'app-patriotic-navbar',
  templateUrl: './patriotic-navbar.component.html',
  styleUrls: ['./patriotic-navbar.component.css'],
  standalone: false
})
export class PatrioticNavbarComponent implements OnInit {
  @Input() language: 'en' | 'hi' = 'en';
  @Output() languageChange = new EventEmitter<'en' | 'hi'>();

  mobileMenuOpen = false;
  scrolled = false;
  activeDropdown: string | null = null;

  navItems: NavItem[] = [
    { nameEn: 'Home', nameHi: 'मुखपृष्ठ', href: '#' },
    { nameEn: 'About WRIS', nameHi: 'WRIS के बारे में', href: '#' },
    { nameEn: 'Modules', nameHi: 'मॉड्यूल', href: '#' },
    { nameEn: 'Tools', nameHi: 'उपकरण', href: '#' },
    { nameEn: 'Data Download', nameHi: 'डेटा डाउनलोड', href: '#', badge: true },
    { nameEn: 'Publications', nameHi: 'प्रकाशन', href: '#' },
    { nameEn: 'Contact', nameHi: 'संपर्क', href: '#' },
  ];

  leftLogos = [
    { text: 'GOI', class: 'emblem' },
    { text: 'NWM', class: 'nwm' },
    { text: 'Water', class: 'water-drop' },
  ];

  rightLogos = [
    { text: 'DI', class: 'digital-india' },
    { text: 'SB', class: 'swachh-bharat' },
    { text: 'AK', class: 'azadi' },
  ];

  ngOnInit(): void {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled = window.scrollY > 20;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  setActiveDropdown(itemName: string | null): void {
    this.activeDropdown = itemName;
  }

  isDropdownActive(itemName: string): boolean {
    return this.activeDropdown === itemName;
  }

  setLanguage(language: 'en' | 'hi'): void {
    this.languageChange.emit(language);
  }
}
