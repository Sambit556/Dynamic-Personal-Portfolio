/**
 * ============================================================================
 *  PORTFOLIO CONFIGURATION
 *  Edit any text, color, link, skill, project, certificate, or background
 *  setting below. Save the file and refresh your browser to see changes.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  meta: {
    title: 'Sambit Portfolio',
    description:
      'Sambit Kumar Bhuyan — Software Engineer experience in building scalable backend systems, full-stack applications, cloud solutions, and Industrial IoT platforms using Node.js, Python, AWS, Azure, and modern AI/ML technologies.',
    favicon: './assets/images/logo.svg?v=2',
  },

  /* --------------------------------------------------------------------------
   * SECURITY & CONTENT PROTECTION
   * ------------------------------------------------------------------------ */
  security: {
    disableRightClick: true,
    disableDevToolsShortcuts: true,
    protectImages: true,
  },

  /* --------------------------------------------------------------------------
   * THEME & APPEARANCE
   * ------------------------------------------------------------------------ */
  theme: {
    accent: '#ffdb70',
    accentStrong: '#f5b82e',
    pageBg: '#06080d',
    surfaceBg: 'rgba(19, 22, 31, 0.86)',
    surfaceElevated: '#1a1e2a',
    cardRadius: '16px',
    glassBlur: '10px',
  },

  /* --------------------------------------------------------------------------
   * INTERACTIVE HEXAGON BACKGROUND
   * ------------------------------------------------------------------------ */
  background: {
    enabled: true,
    hexRadiusDesktop: 13,
    hexRadiusMobile: 10,
    hexGap: 3,
    orbitSpeed: 0.95,
    orbitRadius: 3.2,
    glowColorRgb: '56, 189, 248', // Cyan-blue neon (R, G, B)
    spotlightRadius: 220,
    repulsionRadius: 155,
    repulsionStrength: 14,
    particleCountDesktop: 34,
    particleCountMobile: 18,
  },

  /* --------------------------------------------------------------------------
   * SIDEBAR PROFILE
   * ------------------------------------------------------------------------ */
  profile: {
    firstName: 'Sambit Kumar',
    lastName: 'Bhuyan',
    role: 'Full-Stack Developer',
    avatar: './assets/images/Clear_My photo_final (2).svg',
    availability: {
      show: true,
      text: 'Available for opportunities',
    },
    contacts: [
      {
        label: 'Email',
        value: 'sambitkumarbhuyan566@gmail.com',
        href: 'mailto:sambitkumarbhuyan566@gmail.com',
        icon: 'mail-outline',
        copyable: true,
      },
      {
        label: 'Phone',
        value: '+91 89******34',
        icon: 'phone-portrait-outline',
        copyable: true,
      },
      {
        label: 'Birthday',
        value: '22nd December, 2002',
        datetime: '2002-12-22',
        icon: 'calendar-outline',
      },
      {
        label: 'Location',
        value: 'Bengaluru, India',
        icon: 'location-outline',
      },
    ],
    socials: [
      {
        label: 'GitHub',
        url: 'https://github.com/Sambit556',
        icon: 'logo-github',
      },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/sambit-kumar-bhuyan566',
        icon: 'logo-linkedin',
      },
      {
        label: 'Send Email',
        url: 'mailto:sambitkumarbhuyan566@gmail.com',
        icon: 'mail-outline',
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * NAVIGATION TABS (set visible: false to hide any tab)
   * To add a new tab (e.g. Blog):
   *   1. Add { id: 'blog', label: 'Blog', visible: true } below.
   *   2. Add a matching `blog: { title: 'Blog', items: [ ... ] }` section!
   * ------------------------------------------------------------------------ */
  navigation: [
    { id: 'about', label: 'About Me', visible: true },
    { id: 'experience', label: 'Experience', visible: true },
    { id: 'portfolio', label: 'Portfolio', visible: true },
    { id: 'achievements', label: 'Achievements', visible: true },
    { id: 'contact', label: 'Contact', visible: true },
  ],

  /* --------------------------------------------------------------------------
   * ABOUT PAGE
   * ------------------------------------------------------------------------ */
  about: {
    title: 'About Me',
    paragraphs: [
      "Results-driven Software Engineer specializing in architecting and developing scalable, high-performance backend systems, enterprise-grade applications, and end-to-end full-stack solutions using Node.js, Python, React, and modern database technologies.",
      "Proficient in cloud engineering (AWS & Azure), microservices architecture, Industrial & Medical IoT, distributed systems, and AI/LLM integrations, with a strong emphasis on system reliability, performance optimization, security, and delivering business-critical software solutions.",
    ],
    stats: [
      { value: '27+', label: 'Projects & Engagements' },
      // { value: '6', label: 'Certifications' },
      { value: ' IOT, Cloud, MERN', label: 'Core Stack' },
      { value: 'Bengaluru, India', label: 'Based in' },
    ],
    servicesTitle: "What I'm Doing",
    services: [
      {
        title: 'Front-End Development',
        description:
          'Building responsive, scalable, and intuitive user interfaces with React, modern JavaScript, and a focus on performance and user experience.',
        icon: './assets/images/icon-design.svg',
      },
      {
        title: 'Back-End & API Engineering',
        description: 'Designing scalable backend architectures, robust APIs, efficient data models, secure authentication, authorization, and high-performance systems.',
        icon: './assets/images/icon-dev.svg',
      },
      {
        title: 'Cloud & IoT Solutions',
        description:
          'Engineering cloud-native applications and Industrial IoT solutions using AWS, Azure, MQTT, real-time data processing, and distributed system architectures.',
        icon: './assets/images/java.png',
      },
      {
        title: 'Freelancing & Technical Consulting',
        description:
          'Collaborating with international clients and teams to deliver software solutions, conduct technical assessments, improve product usability, and provide engineering consulting.',
        icon: './assets/images/freer.png',
      },
    ],
    testimonialsTitle: 'Testimonials',
    testimonials: [
      {
        name: 'Kumar Biplab Sahoo',
        role: 'Client • Corporate Web Identity',
        date: '19 Feb, 2024',
        avatar: './assets/images/my-avatar.png',
        quote:
          'Sambit was hired to create our corporate identity and web presence. We were very pleased with the work done—he brings strong development experience and genuinely cares about client needs.',
      },
      {
        name: 'Monalisa Patra',
        role: 'Partner • Operations & Web',
        date: '12 Jan, 2024',
        avatar: './assets/images/avatar-2.png',
        quote:
          'We have experienced increased productivity, cost savings, and improved customer satisfaction since partnering with Sambit on our digital workflows.',
      },
      {
        name: 'Skyy Skill Team',
        role: 'Teammate • Skyy Skill Academy',
        date: '05 Nov, 2023',
        avatar: './assets/images/avatar-4.png',
        quote:
          'Sambit led the backend architecture for our College Management System with clean APIs, reliable authentication, and clear communication throughout the project lifecycle.',
      },
    ],
    demosTitle: 'Live Web Demos',
    demos: [
      {
        title: 'Netflix UI',
        url: 'https://netflix_page.surge.sh',
        image: './assets/images/netflix.jpg',
      },
      {
        title: 'Slack App',
        url: 'https://slack-salesforce.netlify.app',
        image: './assets/images/Slack-Logo-Transparent.png',
      },
      {
        title: 'Spotify Web',
        url: 'https://spotifyy-music.netlify.app/',
        image: './assets/images/images.png',
      },
      {
        title: 'Myntra API',
        url: 'https://myntra_api.surge.sh/',
        image: './assets/images/Myntra-Logo.png',
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * EXPERIENCE PAGE
   * ------------------------------------------------------------------------ */
  experience: {
    title: 'Experience',
    resumeButtonText: 'Download Resume',
    resumePdf: './assets/images/Sambit_Resume.pdf',
    resumeFileName: 'Sambit_Kumar_Bhuyan_Resume.pdf',
    workTitle: 'Work & Training Experience',
    work: [
      {
        title: 'Full-Stack & Distributed Systems Upskilling',
        period: '2024 — Present',
        description:
          'Building real-time applications with Socket.IO, containerizing services with Docker, and implementing high-speed caching and session stores using Redis.',
      },
      {
        title: 'MERN Full-Stack Training — Skyy Skill Academy',
        period: 'Feb 2024 — Nov 2024',
        description:
          'Led the full-fledged backend environment for a group-based "College Management System" project using Node.js, Express, and MongoDB.',
      },
      {
        title: 'Web Development Intern — TCR Innovation',
        period: 'Sep 2022 — Nov 2022',
        description:
          'Front-end development internship building a responsive educational content streaming and learning platform using modern HTML, CSS, and JavaScript.',
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        title: 'JSpiders: Java & MERN Training Institute',
        period: 'Feb 2024 — 2024',
        description:
          'Intensive training in Core Java, SQL database querying, MERN stack development, software development lifecycle (SDLC), and professional communication.',
      },
      {
        title: 'Balasore College of Engineering and Technology',
        period: '2020 — 2024',
        description:
          'Focused on practical and theoretical computer science fundamentals including programming languages, data structures, and computer networks.',
      },
      {
        title: 'Sai Brundaban Institute of Science and Technology',
        period: '2018 — 2020',
        description: 'Higher secondary education with a focus on science and mathematics.',
      },
    ],
    skillsTitle: 'Technical Skills',
    skills: [
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'Core Java', level: 85 },
      { name: 'MongoDB', level: 85 },
      { name: 'Redis', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'HTML5 & CSS3', level: 80 },
      { name: 'REST APIs', level: 75 },
      { name: 'SQL', level: 70 },
      { name: 'React.js', level: 55 },
      { name: 'Linux', level: 55 },
    ],
  },

  /* --------------------------------------------------------------------------
   * PORTFOLIO PAGE
   * ------------------------------------------------------------------------ */
  portfolio: {
    title: 'Portfolio',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'backend', label: 'Backend & API' },
      { id: 'frontend', label: 'Frontend & Web' },
      { id: 'blockchain-java', label: 'Blockchain & Java' },
      { id: 'freelancing', label: 'Freelancing' },
    ],
    projects: [
      {
        title: 'PhonePe Payment Integration',
        categoryId: 'backend',
        categoryLabel: 'Backend & API',
        image: './assets/images/phonepayjpg.jpg',
        url: 'https://github.com/Sambit556/Phonepay-Payment-integration',
        icon: 'eye-outline',
      },
      {
        title: 'College Management System',
        categoryId: 'backend',
        categoryLabel: 'Node.js Backend',
        image: './assets/images/maxresdefault.jpg',
        url: 'https://github.com/Sambit556/College-Management-System__Backend-in-Node-JS',
        icon: 'eye-outline',
      },
      {
        title: 'Blockchain Booking Application',
        categoryId: 'blockchain-java',
        categoryLabel: 'Solidity & Web3',
        image: './assets/images/blockchain.jpg',
        url: 'https://github.com/Sambit556/Solidity-Program',
        icon: 'eye-outline',
      },
      {
        title: 'Car Rental System',
        categoryId: 'blockchain-java',
        categoryLabel: 'Java Development',
        image: './assets/images/download.jpg',
        url: 'https://github.com/Sambit556',
        icon: 'eye-outline',
      },
      {
        title: 'Netflix Streaming UI',
        categoryId: 'frontend',
        categoryLabel: 'Frontend Development',
        image: './assets/images/netflix-landing-page-2.png',
        url: 'https://github.com/Sambit556/Netflix-the-video-stream-platform-clone',
        icon: 'eye-outline',
      },
      {
        title: 'Slack Workspace UI',
        categoryId: 'frontend',
        categoryLabel: 'Web Design & Frontend',
        image: './assets/images/slack.jpeg',
        url: 'https://slack-salesforce.netlify.app',
        icon: 'eye-outline',
      },
      {
        title: 'Product & UX Consultancy',
        categoryId: 'freelancing',
        categoryLabel: 'Freelancing',
        image: './assets/images/freelancer3.webp',
        url: 'https://www.usertesting.com/',
        icon: 'open-outline',
      },
      {
        title: 'Advising & UI Review',
        categoryId: 'freelancing',
        categoryLabel: 'Freelancing',
        image: './assets/images/freelancer2.png',
        url: 'https://www.usercrowd.com/',
        icon: 'open-outline',
      },
      {
        title: 'Testing & Feedback',
        categoryId: 'freelancing',
        categoryLabel: 'Freelancing',
        image: './assets/images/freelancer1.png',
        url: 'https://www.playbookux.com/',
        icon: 'open-outline',
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * ACHIEVEMENTS PAGE
   * ------------------------------------------------------------------------ */
  achievements: {
    title: 'Achievements',
    items: [
      {
        title: 'Frontend Development by TCR Innovation',
        category: 'Frontend Development',
        date: 'Sep 21, 2022',
        datetime: '2022-09-21',
        image: './assets/images/1664025466655.jpg',
      },
      {
        title: 'Blockchain Training by Internshala',
        category: 'Blockchain Development',
        date: 'Oct 30, 2022',
        datetime: '2022-10-30',
        image: './assets/images/Blockchain Training - Certificate of Completions-mark_page-0001.jpg',
      },
      {
        title: 'Ethical Hacking by Internshala',
        category: 'Ethical Hacking',
        date: 'Dec 25, 2023',
        datetime: '2023-12-25',
        image: './assets/images/Ethical Hacking Training - Certificate of Completion_page-0001.jpg',
      },
      {
        title: 'National Service Scheme by BCET',
        category: 'National Service Scheme',
        date: 'Feb 23, 2022',
        datetime: '2022-02-23',
        image: './assets/images/cert-nss-bcet.jpg',
      },
      {
        title: 'Skill Dev by Mahindra Pride Classroom',
        category: 'Skill Development',
        date: 'Feb 23, 2021',
        datetime: '2021-02-23',
        image: './assets/images/cert-mahindra-pride.jpg',
      },
      {
        title: 'Ethical Hacking by Scholiverse',
        category: 'Cybersecurity',
        date: 'Feb 12, 2024',
        datetime: '2024-02-12',
        image: './assets/images/CAN_27986946_2398432_page-0001.jpg',
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * CONTACT PAGE
   * ------------------------------------------------------------------------ */
  contact: {
    title: 'Contact',
    directEmail: 'sambitkumarbhuyan566@gmail.com',
    web3formsAccessKey: 'a708275a-f59e-417c-9e0a-5085be9a25bd',
    showMap: true,
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18563.03495136501!2d77.60125316578967!3d12.914427966495516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae14fc91a93031%3A0xf0afe62576cbdc3f!2sBTM%20Layout%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1714420248695!5m2!1sen!2sin',
    formTitle: 'Send a Direct Message',
    placeholders: {
      name: 'Your Full Name',
      email: 'Your Email Address',
      subject: 'Subject (e.g. Project Inquiry, Hiring)',
      message: 'Write your message here...',
    },
    submitText: 'Send Message',
  },
};
