export interface ExperienceItem {
  title: string;
  company: string;
  date: string;
  current?: boolean;
  highlights: string[];
  tech: string;
}

export interface EducationItem {
  degree: string;
  school: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface CvTranslation {
  name: string;
  title: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };
  sections: {
    techStack: string;
    languages: string;
    summary: string;
    experience: string;
    education: string;
    leadership: string;
  };
  skillCategories: {
    core: string;
    cloud: string;
    industrial: string;
  };
  techLabel: string;
  summaryContent: string;
  skills: {
    core: string;
    cloud: string;
    industrial: string;
  };
  experienceItems: ExperienceItem[];
  educationItems: EducationItem[];
  leadership: string[];
  languages: LanguageItem[];
}

export const translations: Record<'en' | 'cs', CvTranslation> = {
  en: {
    name: 'Mgr. Ing. Pavel Dytrych',
    title: 'Senior Full-Stack Developer · Tech Lead',
    contact: {
      email: 'dytrych.pav@gmail.com',
      phone: '+420 774 399 014',
      location: 'Prague, Czech Republic',
      linkedin: 'linkedin.com/in/pavel-dytrych',
      github: 'github.com/BroomEx',
    },
    sections: {
      techStack: 'Core skills',
      languages: 'Languages',
      summary: 'Summary',
      experience: 'Experience',
      education: 'Education',
      leadership: 'Leadership & interests',
    },
    skillCategories: {
      core: 'Core technologies',
      cloud: 'Cloud & infrastructure',
      industrial: 'Industrial & embedded',
    },
    techLabel: 'Technologies',
    summaryContent:
      'Senior Full-Stack Developer and Tech Lead with 8+ years of experience building enterprise and industrial software solutions using Angular and .NET technologies. Specialized in real-time systems, energy infrastructure, telemetry, and hardware-software integration. Experienced in leading projects from architecture and business analysis to deployment and long-term maintenance. Strong background in critical infrastructure systems, distributed energy management, and custom embedded device development.',
    skills: {
      core: 'Angular, TypeScript, .NET / ASP.NET Core, C#, MSSQL, REST APIs, SignalR, Entity Framework Core, Blazor',
      cloud: 'Azure, Redis, RabbitMQ, Git',
      industrial: 'Modbus, IEC 60870-5-104, ARM / AVR, LoRaWAN',
    },
    experienceItems: [
      {
        title: 'Solution Architect / Business Analyst',
        company: 'Trask',
        date: 'September 2026 – Present',
        current: true,
        highlights: ['Specialized in electricity grid flexibility.'],
        tech: '',
      },
      {
        title: 'Tech Lead / Senior Full-Stack Developer',
        company: 'Siesta Labs',
        date: '2021 – September 2026',
        highlights: [
          'Leading development of energy management platforms integrated with the Czech national grid operator (ČEPS).',
          'Responsible for system architecture, business analysis, backend and frontend development, and long-term platform maintenance.',
          'Developed real-time telemetry and ancillary services processing systems for distributed energy resource coordination.',
          'Designed integrations with MMS and industrial communication protocols for automated operational planning and bidding.',
        ],
        tech: 'Angular, .NET, SignalR, MSSQL, Azure, Modbus, IEC 60870-5-104',
      },
      {
        title: 'Full-Stack Mobile Developer',
        company: 'IntelStudio',
        date: '2020 – 2021',
        highlights: [
          'Designed and developed a mobile application for one of the largest garden equipment retailers in the Czech Republic.',
          'Built warehouse management and sales support modules using Ionic and Angular.',
          'Delivered the majority of the application independently, from architecture to deployment.',
        ],
        tech: 'Ionic, Angular',
      },
      {
        title: 'Full-Stack Developer',
        company: 'Nakupbezpecne.cz',
        date: '2020',
        highlights: [
          'Co-developed an e-commerce platform generator for small businesses during the COVID-19 pandemic.',
          'Delivered core administration functionality within a one-week development cycle.',
          'Implemented backend APIs and real-time communication features.',
        ],
        tech: 'Angular, ASP.NET Core, SignalR, MSSQL',
      },
      {
        title: 'Full-Stack Developer',
        company: 'Adel Operations',
        date: '2019 – 2020',
        highlights: [
          'Developed frontend and backend features for a cryptocurrency-based investment trading platform.',
          'Focused on real-time user interactions and financial application workflows.',
        ],
        tech: 'Angular, ASP.NET Core, SignalR, MSSQL',
      },
      {
        title: 'Embedded Systems Developer',
        company: 'UCEEB',
        date: '2017 – 2018',
        highlights: [
          'Designed and developed a vibration measurement control unit using LoRaWAN communication.',
          'Created PCB designs, firmware, and hardware communication logic for industrial monitoring.',
        ],
        tech: 'ANSI C, ARM, LoRaWAN, Eagle',
      },
      {
        title: 'Software Developer',
        company: 'Siesta Solution',
        date: '2015 – 2020',
        highlights: [
          'Developed and maintained hotel management software and mobile applications.',
          'Worked on system integrations, reporting tools, and business analytics features.',
        ],
        tech: 'C#, Angular, Entity Framework, Xamarin, NativeScript',
      },
    ],
    educationItems: [
      {
        degree: 'Information and Library Studies, Mgr.',
        school: 'Masaryk University, Faculty of Arts, 2021–2024',
      },
      {
        degree: 'Intelligent Buildings, Ing.',
        school: 'Czech Technical University in Prague, Faculty of Electronics, 2016–2018',
      },
      {
        degree: 'Applied Computer Science and Controlling, Bc.',
        school: 'Brno University of Technology, Faculty of Mechanical Engineering, 2013–2016',
      },
    ],
    leadership: [
      'Technical Director of the Beseda u Bigbítu music festival (besedaubigbitu.cz), responsible for technical production coordination and crew management.',
      'Previously involved in technical production and volunteer coordination for major Czech cultural events and festivals.',
      'Personal interest in embedded hardware and IoT systems using Arduino, Raspberry Pi, and ESP32 platforms.',
    ],
    languages: [
      { name: 'Czech', level: 'Native' },
      { name: 'English', level: 'Professional' },
      { name: 'German', level: 'Basic (A1)' },
    ],
  },
  cs: {
    name: 'Mgr. Ing. Pavel Dytrych',
    title: 'Senior Full-Stack Vývojář · Tech Lead',
    contact: {
      email: 'dytrych.pav@gmail.com',
      phone: '+420 774 399 014',
      location: 'Praha, Česká republika',
      linkedin: 'linkedin.com/in/pavel-dytrych',
      github: 'github.com/BroomEx',
    },
    sections: {
      techStack: 'Klíčové dovednosti',
      languages: 'Jazyky',
      summary: 'Shrnutí',
      experience: 'Zkušenosti',
      education: 'Vzdělání',
      leadership: 'Zájmy a vedení',
    },
    skillCategories: {
      core: 'Klíčové technologie',
      cloud: 'Cloud a infrastruktura',
      industrial: 'Průmyslové a embedded systémy',
    },
    techLabel: 'Technologie',
    summaryContent:
      'Full-Stack vývojář a Tech Lead s více než 8 lety zkušeností s budováním podnikových a průmyslových softwarových řešení pomocí technologií Angular a .NET. V posledních letech jsem se intenzivně věnoval real-time systémům v oblasti energetiky, zpracování telemetrie a integraci hardwaru se softwarem. Mám zkušenost s řízením a realizací projektů v jejich celém rozsahu – od úvodní byznys analýzy a návrhu architektury až po finální nasazení a dlouhodobou údržbu.',
    skills: {
      core: 'Angular, TypeScript, .NET / ASP.NET Core, C#, MSSQL, REST APIs, SignalR, Entity Framework Core, Blazor',
      cloud: 'Azure, Redis, RabbitMQ, Git',
      industrial: 'Modbus, IEC 60870-5-104, ARM / AVR, LoRaWAN',
    },
    experienceItems: [
      {
        title: 'Solution architekt / Business analytik',
        company: 'Trask',
        date: 'Září 2026 – současnost',
        current: true,
        highlights: ['Specializace na flexibilitu elektrické sítě.'],
        tech: '',
      },
      {
        title: 'Tech Lead / Senior Full-Stack Vývojář',
        company: 'Siesta Labs',
        date: '2021 – Září 2026',
        highlights: [
          'Vedení vývoje platforem pro energetický management integrovaných s ČEPS.',
          'Odpovědnost za architekturu systému, byznys analýzu, vývoj backendu i frontendu a dlouhodobou údržbu platformy.',
          'Vývoj systémů pro zpracování telemetrie v reálném čase a podpůrných služeb pro koordinaci distribuovaných energetických zdrojů.',
          'Návrh integrací s MMS a průmyslovými komunikačními protokoly pro automatizované operativní plánování a nabízení.',
        ],
        tech: 'Angular, .NET, SignalR, MSSQL, Azure, Modbus, IEC 60870-5-104',
      },
      {
        title: 'Full-Stack Mobile Developer',
        company: 'IntelStudio',
        date: '2020 – 2021',
        highlights: [
          'Návrh a vývoj mobilní aplikace pro jednoho z největších prodejců zahradní techniky v ČR.',
          'Tvorba modulů pro správu skladu a podporu prodeje pomocí Ionic a Angular.',
          'Samostatné dodání většiny aplikace od architektury až po nasazení.',
        ],
        tech: 'Ionic, Angular',
      },
      {
        title: 'Full-Stack Developer',
        company: 'Nakupbezpecne.cz',
        date: '2020',
        highlights: [
          'Spoluvývoj generátoru e-shopů pro malé podniky během pandemie COVID-19.',
          'Dodání klíčové administrativní funkcionality během týdenního vývojového cyklu.',
          'Implementace backendových API a funkcí pro komunikaci v reálném čase.',
        ],
        tech: 'Angular, ASP.NET Core, SignalR, MSSQL',
      },
      {
        title: 'Full-Stack Developer',
        company: 'Adel Operations',
        date: '2019 – 2020',
        highlights: [
          'Vývoj frontendových a backendových funkcí pro investiční obchodní platformu založenou na kryptoměnách.',
          'Zaměření na interakce uživatelů v reálném čase a pracovní postupy finančních aplikací.',
        ],
        tech: 'Angular, ASP.NET Core, SignalR, MSSQL',
      },
      {
        title: 'Embedded Systems Developer',
        company: 'UCEEB',
        date: '2017 – 2018',
        highlights: [
          'Návrh a vývoj řídicí jednotky pro měření vibrací s využitím komunikace LoRaWAN.',
          'Tvorba návrhů PCB, firmwaru a hardwarové komunikační logiky pro průmyslový monitoring.',
        ],
        tech: 'ANSI C, ARM, LoRaWAN, Eagle',
      },
      {
        title: 'Software Developer',
        company: 'Siesta Solution',
        date: '2015 – 2020',
        highlights: [
          'Vývoj a údržba softwaru pro správu hotelů a mobilních aplikací.',
          'Práce na systémových integracích, reportovacích nástrojích a funkcích pro byznys analytiku.',
        ],
        tech: 'C#, Angular, Entity Framework, Xamarin, NativeScript',
      },
    ],
    educationItems: [
      {
        degree: 'Informační studia a knihovnictví, Mgr.',
        school: 'Masarykova univerzita, Filozofická fakulta, 2021–2024',
      },
      {
        degree: 'Inteligentní budovy, Ing.',
        school: 'České vysoké učení technické v Praze, Fakulta elektrotechnická, 2016–2018',
      },
      {
        degree: 'Aplikovaná informatika a řízení, Bc.',
        school: 'Vysoké učení technické v Brně, Fakulta strojního inženýrství, 2013–2016',
      },
    ],
    leadership: [
      'Technický ředitel hudebního festivalu Beseda u Bigbítu (besedaubigbitu.cz), zodpovědný za koordinaci technické produkce a správu týmu.',
      'Dříve zapojen do technické produkce a koordinace dobrovolníků pro významné české kulturní akce a festivaly.',
      'Osobní zájem o vestavěný hardware a IoT systémy využívající platformy Arduino, Raspberry Pi a ESP32.',
    ],
    languages: [
      { name: 'Čeština', level: 'Rodilý mluvčí' },
      { name: 'Angličtina', level: 'Profesionální úroveň' },
      { name: 'Němčina', level: 'Základy (A1)' },
    ],
  },
};
