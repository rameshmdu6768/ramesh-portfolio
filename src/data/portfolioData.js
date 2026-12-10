// Centralized portfolio data for Ramesh Kumar C.
// Edit any field below to update content across the entire portfolio.

export const portfolioData = {
  personal: {
    name: 'Ramesh Kumar C',
    role: 'PHP Laravel Full Stack Developer',
    experience: '3.6 Years',
    location: 'Madurai, Tamil Nadu',
    availability: 'Immediate Joiner',
    headlineSubtitle: 'Building Scalable Web Applications, RESTful APIs & Payment Workflows',
    summary:
      'PHP Laravel Full Stack Developer with 3.6 years of experience building and maintaining web applications across temple management, jewellery billing, task management, and CRM domains. Skilled in PHP, Laravel, JavaScript, React, MySQL, PostgreSQL, RESTful APIs, and third-party payment gateway integration.',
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
    heading: 'Full-Stack Engineering Focused on Reliable Business Workflows',
    paragraphs: [
      'I am a PHP Laravel Full Stack Developer based in Madurai, Tamil Nadu with 3.6 years of hands-on experience building and maintaining web applications across temple management (ERP), jewellery billing, task management, and CRM domains.',
      'My work spans end-to-end booking workflows, billing and inventory features, role-based access control, reporting and PDF/Excel exports, and RESTful API integrations for web, kiosk, and mobile applications.',
      'I focus on maintainable OOP and MVC code, reliable payment gateway transactions (Stripe, Fiuu Online, Razorpay), database query optimization in MySQL and PostgreSQL, and practical business workflows.',
    ],
    highlights: [
      {
        key: 'backend',
        title: 'PHP & Laravel Development',
        description:
          'Building structured OOP & MVC applications, Query Builder logic, cron jobs, email notifications, and maintainable services.',
      },
      {
        key: 'api',
        title: 'RESTful APIs & Security',
        description:
          'Developing RESTful APIs for web, kiosk, and mobile apps with middleware, authentication, role-based authorization, and validation.',
      },
      {
        key: 'frontend',
        title: 'Frontend Engineering',
        description:
          'Creating responsive interfaces and UI enhancements using React, JavaScript, jQuery, HTML5, and CSS3.',
      },
      {
        key: 'database',
        title: 'Database Optimization',
        description:
          'Designing relational schemas, writing efficient SQL queries, and optimizing performance in MySQL and PostgreSQL.',
      },
      {
        key: 'debugging',
        title: 'Payment Gateways & Testing',
        description:
          'Integrating Stripe, Fiuu Online, and Razorpay transaction workflows alongside debugging and functional testing.',
      },
      {
        key: 'business',
        title: 'Business Workflows & Exports',
        description:
          'Delivering booking, billing, inventory, CRM, staff commission, and PDF/Excel reporting features.',
      },
    ],
  },

  skills: [
    {
      category: 'Backend',
      description: 'Server-side architecture, security, APIs, and payment integrations',
      items: [
        'PHP',
        'Laravel',
        'RESTful APIs',
        'Middleware & Auth',
        'Role-Based Authorization',
        'Stripe',
        'Fiuu Online',
        'Razorpay',
        'Cron Jobs',
      ],
    },
    {
      category: 'Frontend',
      description: 'Responsive layouts, interactive components, and UI enhancements',
      items: ['React', 'JavaScript', 'jQuery', 'HTML5', 'CSS3'],
    },
    {
      category: 'Database',
      description: 'Relational schema design, Query Builder, and performance tuning',
      items: ['MySQL', 'PostgreSQL', 'SQL Optimization', 'MVC Architecture'],
    },
    {
      category: 'Tools',
      description: 'Version control, editors, reporting, and modern AI coding tools',
      items: [
        'Git',
        'GitHub',
        'VS Code',
        'Sublime Text',
        'Claude',
        'Cursor',
        'Kiro',
        'PDF/Excel Exports',
      ],
    },
  ],

  experience: [
    {
      role: 'PHP Laravel Full Stack Developer',
      company: 'Grasp Software Solutions Pvt. Ltd., Madurai',
      period: 'April 2026 – October 2026',
      focus: 'Temple Management System (ERP), Payment Gateways & RESTful APIs',
      responsibilities: [
        'Developed and maintained core modules including Pooja Booking, Hall Booking, Food Offering Booking, Donations, and Devotee Management.',
        'Implemented end-to-end booking workflows covering creation, editing, cancellation, approval, payment tracking, and receipt generation.',
        'Developed staff commission management features for Pooja and Hall Bookings, including commission calculations and payment tracking.',
        'Integrated Stripe and Fiuu Online payment gateways into booking transaction workflows.',
        'Developed and integrated RESTful APIs to support kiosk and mobile application functionality.',
        'Implemented booking validations, permission-based actions, tenant-specific configuration handling, and ongoing reporting/UI enhancements.',
      ],
    },
    {
      role: 'PHP Developer',
      company: 'Elroi Software Solutions, Madurai',
      period: 'May 2023 – March 2026',
      focus: 'Abacux Jewellery Billing, Task Management & CRM Systems',
      responsibilities: [
        'Developed Purchase Invoice, Paybill, Estimates, Sales Invoice, and Sales Receipt modules for Abacux Billing Software (Jewellery).',
        'Built stock management with unique tag product tracking and multi-product billing calculations (quantity, rate, wastage, making charges, and GST).',
        'Created PDF and Excel export functionality and contributed to dashboard analytics.',
        'Developed project, task list, and task management modules with status and priority workflows (To Do, In Progress, Review, Completed).',
        'Implemented task attachments for images, videos, PDF, and Excel files using Amazon S3 with preview, download, and email notifications.',
        'Contributed to CRM functionality for managing leads, contacts, and customer interaction workflows.',
      ],
    },
  ],

  projects: [
    {
      id: 'temple-management',
      title: 'Temple Management System (ERP)',
      status: 'Completed',
      description:
        'Enterprise temple ERP handling bookings, donations, devotee records, staff commissions, payment gateways, and kiosk/mobile REST APIs.',
      technologies: ['PHP', 'Laravel', 'React', 'PostgreSQL', 'RESTful APIs', 'Stripe', 'Fiuu Online'],
      highlights: [
        'Pooja, Hall & Food Offering booking lifecycle with approvals & receipts',
        'Staff commission calculations & payment tracking',
        'Stripe & Fiuu Online integrations + kiosk/mobile REST APIs',
      ],
      githubUrl: null,
    },
    {
      id: 'abacux-jewellery-billing',
      title: 'Abacux Billing Software (Jewellery)',
      status: 'Completed',
      description:
        'Comprehensive jewellery billing and inventory management application supporting invoices, estimates, GST/wastage calculations, and exports.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'jQuery'],
      highlights: [
        'Purchase Invoice, Paybill, Estimates, Sales Invoice & Receipt modules',
        'Unique tag stock tracking with wastage, making charges & GST billing',
        'PDF and Excel exports with dashboard analytics',
      ],
      githubUrl: null,
    },
    {
      id: 'task-management-system',
      title: 'Task Management System',
      status: 'Completed',
      description:
        'Collaborative project and task tracking web application featuring workflow stages, cloud file attachments, and automated email alerts.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'Amazon S3', 'JavaScript'],
      highlights: [
        'Project, task list & task management with priority and status workflows',
        'Amazon S3 attachments (images, video, PDF, Excel) with preview & download',
        'Automated email notifications on task creation, assignment & updates',
      ],
      githubUrl: null,
    },
    {
      id: 'crm-system',
      title: 'Customer Relationship Management (CRM)',
      status: 'Completed',
      description:
        'CRM module built to organize leads, manage customer contacts, and streamline customer interaction workflows.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
      highlights: [
        'Lead and contact management workflows',
        'Customer interaction tracking',
        'Role-based access and structured reporting',
      ],
      githubUrl: null,
    },
    {
      id: 'order-to-cash',
      title: 'Order to Cash System',
      status: 'Completed',
      description:
        'Business application for managing end-to-end order-to-cash workflows, streamlining order processing, tracking, and operational handoffs.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      highlights: [
        'Order-to-cash workflow management',
        'Structured relational data handling in MySQL',
        'Role-aware CRUD operations and status tracking',
      ],
      githubUrl: 'https://github.com/rameshmdu6768/laravel-portfolio',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering (B.E.)',
      institution: 'Raja College of Engineering and Technology, Madurai',
      note: 'Built strong analytical, engineering, and problem-solving foundations applied to full-stack PHP & Laravel development.',
    },
    {
      degree: 'Higher Secondary',
      institution: 'Nadar Higher Secondary School, Madurai',
      note: 'Completed higher secondary schooling in Madurai, Tamil Nadu.',
    },
  ],

  contact: {
    email: 'rameshmdu6768@gmail.com',
    emailIsPlaceholder: false,
    phone: '+91 9003846768',
    phoneIsPlaceholder: false,
    linkedin: 'https://www.linkedin.com/in/ramesh-kumar-936309361',
    linkedinLabel: 'linkedin.com/in/ramesh-kumar-936309361',
    linkedinIsPlaceholder: false,
    github: 'https://github.com/rameshmdu6768',
    githubLabel: 'github.com/rameshmdu6768',
    location: 'Madurai, Tamil Nadu',
    availability: 'Immediate Joiner',
  },
}
