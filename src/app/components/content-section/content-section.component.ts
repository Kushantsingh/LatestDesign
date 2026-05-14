import { Component, Input } from '@angular/core';

interface Feature {
  icon: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
}

interface ImportantLink {
  icon: string;
  titleEn: string;
  titleHi: string;
  href: string;
}

@Component({
  selector: 'app-content-section',
  templateUrl: './content-section.component.html',
  styleUrls: ['./content-section.component.css'],
  standalone: false
})
export class ContentSectionComponent {
  @Input() language: 'en' | 'hi' = 'en';

  waterImage = 'https://images.unsplash.com/photo-1618624815049-e3ca0a15df97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdhdGVyJTIwZHJvcGxldCUyMGJsdWV8ZW58MXx8fHwxNzc1ODAzODcyfDA&ixlib=rb-4.1.0&q=80&w=1080';

  wimsSection = {
    titleEn: 'What is WIMS',
    titleHi: 'WIMS क्या है',
    descriptionEn: 'India- Water Resource Information System (WRIS) was created by the MoWR, RD&GR (now MoJS), vide notification of March 28th, 2018, to be a repository of nation-wide water resources data, providing a ‘Single Window’ source of updated data on water resources & allied themes as a part of the National Hydrology Project. India- WRIS acts as a data dissemination platform for hosting static, dynamic, and semi-dynamic water resources spatial and non-spatial data under 130 GIS layers for the entire country through various modules tailored to meet users’ requirements. This platform is based on standardized National GIS framework for all water resources data and information which enables stakeholders to easily access, analyse, manage, and share relevant data. This will help in assessment, monitoring, planning, and development of water resources for Integrated Water Resources Management (IWRM) by utilizing advanced technologies like Geographic Information System (GIS) and Remote Sensing.',
    descriptionHi: 'India-WRIS को जल शक्ति मंत्रालय (वर्तमान में जल शक्ति मंत्रालय) द्वारा 28 मार्च 2018 को राष्ट्रव्यापी जल संसाधन डेटा का केंद्रीकृत भंडार बनाने के लिए विकसित किया गया था। यह राष्ट्रीय हाइड्रोलॉजी परियोजना के हिस्से के रूप में जल संसाधनों और संबंधित विषयों पर अद्यतन डेटा का एक सिंगल विंडो स्रोत प्रदान करता है। India-WRIS स्थैतिक, गतिशील, और अर्ध-गतिशील जल संसाधन स्थानिक और गैर-स्थानिक डेटा को 130 GIS परतों के अंतर्गत होस्ट करने के लिए एक डेटा प्रसारण मंच के रूप में कार्य करता है। यह प्लेटफ़ॉर्म सभी जल संसाधन डेटा और जानकारी के लिए मानकीकृत राष्ट्रीय GIS ढांचे पर आधारित है, जो हितधारकों को आसानी से संबंधित डेटा तक पहुंचने, विश्लेषण करने, प्रबंधित करने, और साझा करने में सक्षम बनाता है।',
    linkHref: '#'
  };

  features: Feature[] = [
    {
      icon: 'layers',
      titleEn: 'GIS Layers',
      titleHi: 'जीआईएस परतें',
      descriptionEn: '150+ comprehensive geographic information system layers covering water resources across India.',
      descriptionHi: '150+ GIS परतें जो पूरे भारत में जल संसाधनों को कवर करती हैं।'
    },
    {
      icon: 'satellite',
      titleEn: 'Remote Sensing',
      titleHi: 'रिमोट सेंसिंग',
      descriptionEn: 'Advanced satellite-based monitoring and analysis for real-time water resource assessment.',
      descriptionHi: 'रीयल-टाइम जल संसाधन मूल्यांकन के लिए उन्नत उपग्रह आधारित निगरानी और विश्लेषण।'
    },
    {
      icon: 'chart',
      titleEn: 'Data Analytics',
      titleHi: 'डेटा विश्लेषण',
      descriptionEn: 'Powerful analytics tools for water resource planning and decision-making.',
      descriptionHi: 'जल संसाधन योजना और निर्णय लेने के लिए शक्तिशाली विश्लेषण उपकरण।'
    },
    {
      icon: 'map',
      titleEn: 'Interactive Maps',
      titleHi: 'इंटरैक्टिव मानचित्र',
      descriptionEn: 'Dynamic, user-friendly mapping interface for exploring water resource data.',
      descriptionHi: 'जल संसाधन डेटा का पता लगाने के लिए गतिशील, उपयोगकर्ता-अनुकूल मानचित्र इंटरफ़ेस।'
    }
  ];

  importantLinks: ImportantLink[] = [
    {
      icon: '📘',
      titleEn: 'WIMS',
      titleHi: 'WIMS',
      href: '#'
    },
    {
      icon: '📊',
      titleEn: 'Water Productivity Atlas-IWMI',
      titleHi: 'Water Productivity Atlas-IWMI',
      href: '#'
    },
    {
      icon: '💧',
      titleEn: 'INDIA-Groundwater Resource Estimation System (IN-GRES)',
      titleHi: 'INDIA-Groundwater Resource Estimation System (IN-GRES)',
      href: '#'
    },
    {
      icon: '📄',
      titleEn: 'Project Documents',
      titleHi: 'परियोजना दस्तावेज़',
      href: '#'
    }
  ];
}
