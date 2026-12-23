export const siteData = {
  company: {
    name: 'Bannar Robotics',
    tagline: 'Innovative Robotics and AI Solutions',
    subTagline: 'Empowering businesses with cutting-edge robotics and AI technology.',
    footerTitle: 'Innovate',
    footerDesc: 'Leading robotics and AI solutions for businesses.',
    email: 'contact@bannarrobotics.com',
    careerEmail: 'career@bannrrobotics.com',
    phone: '8802474694',
    addressLine1: '104, Second Floor, GMS Road',
    addressLine2: 'Dehradun -248001',
    copyright: '© 2024. All rights reserved.',
    heroVideo: 'https://videos.pexels.com/video-files/3946079/3946079-uhd_4096_2160_25fps.mp4'
  },
  domains: [
    {
      id: 'home-automation',
      title: 'Home Automation',
      image: '/images/service-home-automation.jpg',
      link: '/services'
    },
    {
      id: 'agentic-ai',
      title: 'Agentic AI Chatbots',
      image: '/images/service-agentic-ai.jpg',
      link: '/services'
    },
    {
      id: 'iot',
      title: 'IoT',
      image: '/images/iot.png',
      link: '/services'
    },
    {
      id: 'training-and-workshops',
      title: 'Training and Workshops',
      image: '/images/training-enhanced.jpg',
      link: '/pathtoiot'
    },
    {
      id: 'web-app-dev',
      title: 'Web / App Development',
      image: '/images/service-web-app.jpg',
      link: '/services'
    },
    {
      id: '3d-printing',
      title: '3D Printing Services',
      image: '/images/service-3d-printing.jpg',
      link: '/services'
    },
    {
      id: 'autonomous-robots',
      title: 'Autonomous Robots',
      image: '/images/autonomous.jpg',
      link: '/services'
    },
    {
      id: 'drones',
      title: 'Drones / Aerial Vehicles',
      image: '/images/drones.png',
      link: '/services'
    },
    {
      id: 'manipulator-design',
      title: 'Manipulator Design',
      image: '/images/arm.png',
      link: '/services'
    },
    {
      id: 'computer-vision',
      title: 'Computer Vision',
      image: '/images/cv.jpg',
      link: '/services'
    },
    {
      id: 'defence-tech',
      title: 'Defence Tech',
      image: '/images/swarm.png',
      link: '/services'
    },
    {
      id: 'air-quality',
      title: 'Air Quality & Site Monitoring',
      image: '/images/air_q.png',
      link: '/services'
    }
  ],
  services: [
    {
      id: 'home-automation',
      title: 'Home Automation',
      image: '/images/service-home-automation.jpg',
      description:
        'Smart lighting, climate, security, and appliance automation engineered for modern residential and commercial spaces.'
    },
    {
      id: 'agentic-ai-chatbots',
      title: 'Agentic AI Chatbots',
      image: '/images/service-agentic-ai.jpg',
      description:
        'Autonomous multi-step AI chatbots integrated with your CRM, databases, and customer support workflows.'
    },
    {
      id: 'iot',
      title: 'IoT',
      image: '/images/iot.png',
      description:
        'End-to-end Internet of Things sensor networks, edge telemetry, and real-time cloud monitoring dashboards.'
    },
    {
      id: 'training-and-workshops',
      title: 'Training and Workshops',
      image: '/images/training-enhanced.jpg',
      description:
        'Hands-on technical workshops in robotics, embedded systems, ROS2, and AI for school students and engineering graduates.'
    },
    {
      id: 'web-app-development',
      title: 'Web / App Development',
      image: '/images/service-web-app.jpg',
      description:
        'Full-stack web platforms, mobile apps, and real-time hardware control dashboards built for scale.'
    },
    {
      id: '3d-printing-services',
      title: '3D Printing Services',
      image: '/images/service-3d-printing.jpg',
      description:
        'Precision additive manufacturing for custom robot enclosures, drone mounts, and rapid engineering prototypes.'
    }
  ],
  programs: [
    {
      id: 'school',
      title: 'School',
      subtitle: 'Foundation Robotics & STEM Innovation Program',
      badge: 'Grades 6 - 12',
      duration: '8 Weeks',
      format: 'Hands-On Lab + Kit',
      image: '/images/training-enhanced.jpg',
      overview:
        'Practical introduction to circuits, sensors, logic building, and autonomous rover prototyping for school students.',
      modules: [
        {
          title: '01. Electronics & Sensors',
          detail: 'Circuits, microcontrollers, ultrasonic & IR sensing fundamentals.'
        },
        {
          title: '02. Embedded Coding',
          detail: 'Transition from visual logic to Python & Arduino programming.'
        },
        {
          title: '03. Autonomous Rover Build',
          detail: 'Wire, program, and test an obstacle-avoiding robot.'
        },
        {
          title: '04. Project Showcase',
          detail: 'Live prototype demo & STEM certification.'
        }
      ],
      outcomes: ['Take-home robotics kit', 'STEM Achievement Certificate']
    },
    {
      id: 'engineering-graduates',
      title: 'Engineering Graduates',
      subtitle: 'Industry-Ready Robotics, Edge AI & Embedded Systems Track',
      badge: 'B.Tech / M.Tech / Diploma',
      duration: '12 Weeks',
      format: 'Lab + Production Hardware',
      image: '/images/program-graduates.jpg',
      overview:
        'Structured engineering program built by IISc & ex-DRDO researchers to bridge academic theory with production robotics, ROS2, and Edge AI.',
      modules: [
        {
          title: '01. Embedded Linux & Firmware',
          detail: 'STM32/ESP32 interfacing, CAN/UART/SPI protocols, and motor control loops.'
        },
        {
          title: '02. ROS2 & Path Planning',
          detail: 'Gazebo simulation, LiDAR SLAM mapping, and autonomous navigation stacks.'
        },
        {
          title: '03. Computer Vision & Edge AI',
          detail: 'Real-time object detection and neural inference on edge hardware.'
        },
        {
          title: '04. Capstone Deployment',
          detail: 'End-to-end hardware build, field validation, and technical interview prep.'
        }
      ],
      outcomes: ['Production hardware portfolio', '1-on-1 mentor reviews', 'Industry Certification']
    }
  ],
  products: [
    {
      id: 'bannar-charlie',
      name: 'BANNAR LPG/PNG Charlie',
      subtitle: 'With BACKUP NOTIFICATION',
      type: 'ESSENTIAL GAS DETECTOR',
      price: 999.0,
      image: '/images/product-charlie.jpg',
      highlights: [
        'Dual LPG & PNG leak sensing',
        '85 dB built-in siren + LED ring',
        'Backup notification support'
      ],
      details:
        'Compact LPG/PNG gas detector featuring backup notification support for dependable residential and kitchen safety.'
    },
    {
      id: 'bannar-beta',
      name: 'BANNAR Beta',
      subtitle: 'LPG/PNG GAS DETECTOR',
      type: 'WITH BATTERY BACKUP',
      price: 1699.0,
      popular: true,
      image: '/images/product-beta.jpg',
      highlights: [
        'Integrated rechargeable battery backup',
        'Auto-switchover during power cuts',
        'Dual-sensor grille & status indicator'
      ],
      details:
        'Reliable LPG/PNG gas detector equipped with integrated battery backup for uninterrupted protection during power outages.'
    },
    {
      id: 'bannar-alpha',
      name: 'BANNAR Alpha',
      subtitle: 'LPG/PNG Plug Based',
      type: 'PRO SMART GAS DETECTOR',
      price: 2999.0,
      image: '/images/product-alpha.jpg',
      highlights: [
        'Direct plug-based industrial form factor',
        'High-sensitivity continuous monitoring',
        'Commercial & smart kitchen ready'
      ],
      details:
        'Plug-based smart LPG/PNG gas detector engineered for instant leak detection, high-decibel alarm alerts, and continuous safety monitoring.'
    }
  ],
  software: {
    name: 'Righttrack',
    tagline: 'Track Your Way , Easy and Accurate',
    badge: 'Latest Launched Software',
    logo: '/images/logo-righttrack.png'
  },
  team: [
    {
      name: 'RAHUL SHARMA',
      role: 'DIRECTOR',
      credentials: 'MTech Robotics and Autonomous Systems (IISc), Ex DRDO Senior Research Fellow',
      bio: 'Rahul has over 5 years of applied R&D experience at DRDO and the Institute of AI. He has designed electronics schematics, developed control loops for high-precision gimbals, and led system engineering tasks for defence-grade imaging payloads. His core expertise spans computer vision, edge AI, autonomous navigation, and real-time perception for projects ranging from target detection for Armoured Vehicles to high-speed UAV navigation.',
      image: '/images/team-rahul.jpg'
    },
    {
      name: 'GVS MOTISH',
      role: 'CONSULTANT (Computer Vision)',
      credentials: 'MTech (Robotics & Autonomous System) Indian Institute of Science .',
      bio: 'Specializes in computer vision algorithms, spatial perception, and autonomous visual systems.',
      image: '/images/team-surjit.jpg'
    },
    {
      name: 'NAKUL SURVADE',
      role: 'PGTE in R&D dept, Bajaj Auto Limited',
      credentials: 'MTech (Mechanical Engineering) Indian Institute of Science, Bengaluru .',
      bio: 'Brings mechanical systems R&D expertise from Bajaj Auto Limited and IISc Bengaluru.',
      image: '/images/team-nakul.jpg'
    },
    {
      name: 'TUSHAR KURNE',
      role: 'Computer Vision Researcher .',
      credentials: 'MTech (Robotics & Autonomous Systems) Indian Institute of Science, Bengaluru',
      bio: 'Focuses on applied computer vision research and autonomous perception architectures.',
      image: null
    },
    {
      name: 'ARAVIND S',
      role: 'Robotics & Embedded Systems Engineer',
      credentials: 'MTech Robotics and Autonomous Systems (IISc)',
      bio: 'Aravind is an MTech in Robotics & Autonomous Systems at IISc with a BTech in Electronics & Communication. He has practical expertise in embedded systems design for drones, robust position and attitude control of quadrotors, and path planning for unmanned vehicles. His projects include multi-agent surveillance using deep reinforcement learning, ROS integration, and Gazebo simulation.',
      image: null
    },
    {
      name: 'VISHVAS GAJERA',
      role: 'Aerospace Dynamics & Control Specialist',
      credentials: 'BTech in Mechanical Engineering and MTech in Robotics & Autonomous Systems from IISc; currently AOCS Engineer at Pixxel Space.',
      bio: 'Vishvas brings hands-on experience designing spacecraft attitude control systems, vibration analysis, and precision dynamics.',
      image: null
    },
    {
      name: 'RITIK SHARMA',
      role: 'SOFTWARE ENGINEER',
      credentials: 'BTech (Computer Science & Engineering) .',
      bio: 'Builds full-stack software platforms, APIs, and device control interfaces.',
      image: null
    },
    {
      name: 'SURJIT VERMA',
      role: 'IOT ENGINEER',
      credentials: 'BTech (Electrical Engineering) .',
      bio: 'Designs connected hardware, sensor nodes, and industrial IoT telemetry pipelines.',
      image: null
    },
    {
      name: 'VAIBHAV SHRIVASTAVA',
      role: 'BUSINESS COORDINATOR',
      credentials: 'B.Tech (CSE) & Certification in Data Science & Business Analytics',
      bio: 'Vaibhav Shrivastava brings a powerful intersection of technology and market insight to the table. With a B.tech in Computer Science and a professional certification in Data Science & Business Analytics. He understands how to build solutions that not only work technically but also resonate with the end user. His ability to bridge product development with customer behavior makes him a strong asset for organizations aiming to create impactful, market-ready innovations.',
      image: '/images/team-vaibhav.jpg'
    },
    {
      name: 'TUSHAR GOYAL',
      role: 'MARKETING',
      credentials: 'Sales & Marketing Professional',
      bio: 'Tushar is an experienced sales and marketing professional specializing in IT services and products. He has worked with several MNCs, delivering value through precise execution, strong communication, and effective customer relationship management. He is known for building trust with clients and driving growth, he brings a results-oriented approach to every engagement.',
      image: '/images/team-tushar.jpg'
    },
    {
      name: 'SUDHANSHU KUMAR',
      role: 'SENIOR RESEARCH ENGINEER : LG Soft India Ltd.',
      credentials: 'Ex Senior Research fellow : Defence Research & Development Organisation ( DRDO )',
      bio: 'Senior research engineer with deep background in defence R&D and enterprise embedded software.',
      image: '/images/team-sudharsho.jpg'
    },
    {
      name: 'VAIBHAV SINGH',
      role: 'EMBEDDED ENGINEER',
      credentials: 'BTech (Computer Science) .',
      bio: 'Develops firmware and embedded software for real-time robotics hardware.',
      image: null
    }
  ],
  careers: {
    openings: [
      { title: 'APP DEV INTERN', summary: 'Flutter interns wanted, active hiring now.', status: 'Active' },
      { title: 'IOT INTERN', summary: 'Join us to build smart device solutions.', status: 'Active' },
      { title: 'MECHATRONICS INTERN', summary: 'Hands-on roles in machine learning projects.', status: 'Active' },
      { title: 'SOE ENGINEER', summary: 'System & software engineering roles for robotics deployments.', status: 'Active' },
      { title: 'AI/ML INTERN', summary: 'Applied computer vision and machine learning engineering.', status: 'Active' },
      { title: 'BUSINESS DEVELOPMENT INTERN', summary: 'Drive client outreach, partnerships, and growth.', status: 'Active' }
    ],
    faqs: [
      { q: 'How to apply?', a: 'Select your desired profile and click the apply button to submit your details.' },
      { q: 'Are internships paid?', a: 'Payment depends on the profile and company; details are provided in each listing.' },
      { q: 'Can I apply for multiple roles?', a: 'Yes, you can apply for more than one internship, but tailor your application for each.' },
      { q: 'What is the duration?', a: 'Internship lengths vary, usually between 3 to 6 months depending on the role.' },
      { q: 'Is remote work allowed?', a: 'Some internships offer remote options; check each profile for specifics.' },
      { q: 'How do I know if hiring is active?', a: 'Each opening shows an Active or Closed badge indicating current hiring status.' }
    ]
  }
};
