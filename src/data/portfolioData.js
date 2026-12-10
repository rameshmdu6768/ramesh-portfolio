// Centralized portfolio data for Ramesh Kumar.
// Edit any field below to update content across the entire portfolio.

export const portfolioData = {
  personal: {
    name: 'Ramesh Kumar',
    role: 'PHP Laravel Developer',
    experience: '3.6 Years',
    location: 'India',
    availability: 'Immediate Joiner',
    headlineSubtitle: 'Building Scalable Web Applications & REST APIs',
    summary:
      'I am a PHP Laravel Developer with 3.6 years of experience in developing dynamic web applications, REST APIs, CRM systems, billing software and management systems. I have experience working with Laravel, PHP, React.js, JavaScript, jQuery, MySQL and PostgreSQL.',
    resumeUrl: '/Ramesh_Kumar_Resume.pdf',
    resumeFileName: 'Ramesh_Kumar_Resume.pdf',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About Me',
    heading: 'Full-Stack Engineering Focused on Business Systems',
    paragraphs: [
      'I am a PHP Laravel Developer based in India with 3.6 years of hands-on experience building reliable, scalable web applications and enterprise management software.',
      'My work spans the full development lifecycle—from designing normalized relational schemas in MySQL and PostgreSQL and architecting secure REST APIs in Laravel, to crafting responsive interfaces using React.js, JavaScript, jQuery, HTML5, CSS3, and Bootstrap.',
      'I specialize in translating complex business workflows—such as order-to-cash cycles, GST billing, CRM pipelines, and multi-module management systems—into clean, maintainable code backed by thorough debugging and problem-solving.',
    ],
    highlights: [
      {
        key: 'backend',
        title: 'PHP & Laravel Development',
        description:
          'Building structured MVC applications, service layers, authentication flows, and business logic with Laravel and PHP.',
      },
      {
        key: 'api',
        title: 'REST API Architecture',
        description:
          'Designing clean, versioned RESTful APIs with token authentication, request validation, and consistent JSON responses.',
      },
      {
        key: 'frontend',
        title: 'Frontend Engineering',
        description:
          'Developing responsive, interactive user interfaces using React.js, JavaScript, jQuery, HTML5, CSS3, and Bootstrap.',
      },
      {
        key: 'database',
        title: 'Database Management',
        description:
          'Schema design, query optimization, migrations, and reporting across MySQL and PostgreSQL databases.',
      },
      {
        key: 'debugging',
        title: 'Problem-Solving & Debugging',
        description:
          'Diagnosing application bottlenecks, resolving production issues, and maintaining legacy and modern codebases.',
      },
      {
        key: 'business',
        title: 'Business Applications',
        description:
          'Delivering real-world CRM systems, GST billing software, order-to-cash workflows, and operations portals.',
      },
    ],
  },

  skills: [
    {
      category: 'Backend',
      description: 'Server-side architecture, business logic, and secure API design',
      items: [
        'PHP',
        'Laravel',
        'REST API',
        'Authentication & Authorization',
      ],
    },
    {
      category: 'Frontend',
      description: 'Responsive layouts, interactive components, and modern UI',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'jQuery',
        'React.js',
        'Bootstrap',
      ],
    },
    {
      category: 'Database',
      description: 'Relational data modeling, indexing, and complex queries',
      items: ['MySQL', 'PostgreSQL'],
    },
    {
      category: 'Tools',
      description: 'Version control, API testing, and daily development workflow',
      items: ['Git', 'GitHub', 'Postman', 'VS Code'],
    },
  ],

  experience: [
    {
      role: 'PHP Laravel Developer',
      company: 'Graph Software Solution',
      focus: 'Full-Stack Web Applications & REST APIs',
      responsibilities: [
        'Developing Laravel applications tailored to business and operational requirements.',
        'Building REST APIs to power web interfaces and third-party integrations.',
        'Database design and optimization across relational schemas and queries.',
        'Implementing CRUD operations with server-side validation and role-based access.',
        'Debugging and maintaining applications to ensure reliability and smooth performance.',
        'Git version control and team collaboration across feature branches and code reviews.',
      ],
    },
    {
      role: 'PHP Laravel Developer',
      company: 'Elrise Software Solution',
      focus: 'Business Systems, Billing & Management Software',
      responsibilities: [
        'Developing Laravel applications and modular PHP backend services.',
        'Building REST APIs and connecting dynamic frontend views with JavaScript and jQuery.',
        'Database design and optimization for transactional and reporting workloads.',
        'Implementing CRUD operations for core administrative and customer modules.',
        'Debugging and maintaining applications across development and deployment cycles.',
        'Git version control and team collaboration with developers and stakeholders.',
      ],
    },
  ],

  // Note: Update `status` ('Completed' or 'Under Development') or `githubUrl` as projects evolve.
  projects: [
    {
      id: 'order-to-cash',
      title: 'Order to Cash System',
      status: 'Completed',
      description:
        'Business application for managing end-to-end order-to-cash workflows, streamlining order processing, tracking, and operational handoffs.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      highlights: [
        'Order-to-cash workflow management',
        'Structured relational data handling in MySQL',
        'Role-aware CRUD operations and status tracking',
      ],
      githubUrl: 'https://github.com/rameshmdu6768/Ordertocash',
    },
    {
      id: 'abacux-jewellery-billing',
      title: 'Abacux Jewellery Billing Software',
      status: 'Completed',
      description:
        'Comprehensive jewellery billing and inventory management application built to handle retail and wholesale billing operations accurately.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
      highlights: [
        'Invoices, estimates & sales receipts',
        'Stock management & GST calculations',
        'PDF and Excel report generation',
      ],
      githubUrl: null,
    },
    {
      id: 'temple-management',
      title: 'Temple Management System',
      status: 'Under Development',
      description:
        'Full-stack web application designed to digitize and manage temple operations, bookings, donations, and daily administrative activities.',
      technologies: ['Laravel', 'React.js', 'PostgreSQL'],
      highlights: [
        'Pooja Booking & Hall Booking modules',
        'Food Offering & Donations management',
        'Membership & Asset Management',
      ],
      githubUrl: null,
    },
    {
      id: 'crm-task-management',
      title: 'CRM & Task Management System',
      status: 'Under Development',
      description:
        'Centralized platform for managing customer relationships, assigning team tasks, and tracking operational workflows across departments.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
      highlights: [
        'Customer management & interaction logs',
        'Task assignments & progress tracking',
        'Structured workflow management',
      ],
      githubUrl: null,
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering (B.E.) – Civil Engineering',
      institution: 'Raja Rajeshwari Engineering and Technology',
      note: 'Transitioned analytical and engineering problem-solving foundations into full-stack PHP & Laravel software development.',
    },
  ],

  contact: {
    email: 'your.email@example.com',
    emailIsPlaceholder: true,
    phone: '+91 XXXXX XXXXX',
    phoneIsPlaceholder: true,
    linkedin: 'https://linkedin.com/in/your-profile',
    linkedinLabel: 'linkedin.com/in/your-profile',
    linkedinIsPlaceholder: true,
    github: 'https://github.com/rameshmdu6768',
    githubLabel: 'github.com/rameshmdu6768',
    location: 'India',
    availability: 'Immediate Joiner',
  },
}
