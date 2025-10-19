import { Event, EventCategory, OpenSourceProgram, Speaker, EventSchedule } from '../types/events';

export const eventCategories: EventCategory[] = [
  {
    id: '1',
    name: 'Workshops',
    description: 'Hands-on guided learning events',
    icon: 'wrench',
    slug: 'workshops'
  },
  {
    id: '2',
    name: 'Hackathons',
    description: 'Competitive coding & innovation events',
    icon: 'code',
    slug: 'hackathons'
  },
  {
    id: '3',
    name: 'Webinars',
    description: 'Live knowledge sessions with experts',
    icon: 'video',
    slug: 'webinars'
  },
  {
    id: '4',
    name: 'Meetups',
    description: 'Global & local learning community gatherings',
    icon: 'users',
    slug: 'meetups'
  },
  {
    id: '5',
    name: 'Bootcamps',
    description: 'Intensive project-based learning sessions',
    icon: 'rocket',
    slug: 'bootcamps'
  },
  {
    id: '6',
    name: 'Open Source Programs',
    description: 'Global contribution programs',
    icon: 'git-branch',
    slug: 'open-source'
  }
];

export const events: Event[] = [
  {
    id: '1',
    title: 'React Advanced Workshop 2025',
    slug: 'react-advanced-workshop-2025',
    description: 'Master advanced React patterns including Server Components, Suspense, and concurrent features. Build production-ready applications with expert guidance.',
    categoryId: '1',
    categoryName: 'Workshops',
    host: 'Sarah Chen',
    bannerImage: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2025-11-15T10:00:00Z',
    eventEndDate: '2025-11-15T16:00:00Z',
    location: 'Virtual',
    registrationLink: '#',
    status: 'upcoming',
    isFeatured: true
  },
  {
    id: '2',
    title: 'AI Hackathon 2025',
    slug: 'ai-hackathon-2025',
    description: 'Build innovative AI-powered solutions in 48 hours. Compete with teams worldwide, win prizes, and showcase your skills to leading tech companies.',
    categoryId: '2',
    categoryName: 'Hackathons',
    host: 'CodeHarborHub',
    bannerImage: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2025-11-20T00:00:00Z',
    eventEndDate: '2025-11-22T23:59:59Z',
    location: 'Virtual',
    registrationLink: '#',
    status: 'upcoming',
    isFeatured: true
  },
  {
    id: '3',
    title: 'Cloud Architecture Webinar',
    slug: 'cloud-architecture-webinar',
    description: 'Learn scalable cloud architecture patterns from industry experts. Discover best practices for AWS, Azure, and GCP.',
    categoryId: '3',
    categoryName: 'Webinars',
    host: 'Michael Roberts',
    bannerImage: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2025-11-10T14:00:00Z',
    eventEndDate: '2025-11-10T16:00:00Z',
    location: 'Virtual',
    registrationLink: '#',
    status: 'upcoming',
    isFeatured: false
  },
  {
    id: '4',
    title: 'Full Stack Developer Meetup',
    slug: 'fullstack-developer-meetup',
    description: 'Connect with fellow developers, share experiences, and learn about the latest trends in full-stack development.',
    categoryId: '4',
    categoryName: 'Meetups',
    host: 'CodeHarborHub Community',
    bannerImage: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2025-11-25T18:00:00Z',
    eventEndDate: '2025-11-25T21:00:00Z',
    location: 'San Francisco, CA',
    registrationLink: '#',
    status: 'upcoming',
    isFeatured: false
  },
  {
    id: '5',
    title: 'Web3 Development Bootcamp',
    slug: 'web3-development-bootcamp',
    description: 'Intensive 4-week bootcamp covering blockchain fundamentals, smart contracts, DApps, and Web3 technologies.',
    categoryId: '5',
    categoryName: 'Bootcamps',
    host: 'Alex Kumar',
    bannerImage: 'https://images.pexels.com/photos/6771900/pexels-photo-6771900.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2025-12-01T09:00:00Z',
    eventEndDate: '2025-12-29T18:00:00Z',
    location: 'Virtual',
    registrationLink: '#',
    status: 'upcoming',
    isFeatured: true
  },
  {
    id: '6',
    title: 'Python for Data Science Workshop',
    slug: 'python-data-science-workshop-2024',
    description: 'Comprehensive workshop covering NumPy, Pandas, Matplotlib, and machine learning basics with scikit-learn.',
    categoryId: '1',
    categoryName: 'Workshops',
    host: 'Dr. Emily Watson',
    bannerImage: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2024-09-15T10:00:00Z',
    eventEndDate: '2024-09-15T17:00:00Z',
    location: 'Virtual',
    replayLink: '#',
    summaryLink: '#',
    status: 'past',
    isFeatured: false
  },
  {
    id: '7',
    title: 'DevOps Summit 2024',
    slug: 'devops-summit-2024',
    description: 'Annual DevOps conference featuring CI/CD pipelines, containerization, Kubernetes, and infrastructure automation.',
    categoryId: '3',
    categoryName: 'Webinars',
    host: 'DevOps Alliance',
    bannerImage: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    eventDate: '2024-08-20T09:00:00Z',
    eventEndDate: '2024-08-20T18:00:00Z',
    location: 'Virtual',
    replayLink: '#',
    summaryLink: '#',
    status: 'past',
    isFeatured: false
  }
];

export const openSourcePrograms: OpenSourceProgram[] = [
  {
    id: '1',
    name: 'CodeHarborHub Open Source Program',
    slug: 'codeharbor-open-source',
    organizer: 'CodeHarborHub',
    logoImage: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A community-led initiative empowering developers to build impactful open projects. Contribute to real-world projects, get mentorship, and grow your portfolio.',
    duration: 'Year-round',
    eligibility: 'Open to all developers worldwide',
    programType: 'Community',
    participationLink: '#',
    githubRepo: 'https://github.com/codeharbor',
    isActive: true
  },
  {
    id: '2',
    name: 'Google Summer of Code',
    slug: 'google-summer-of-code',
    organizer: 'Google',
    logoImage: 'https://images.pexels.com/photos/270360/pexels-photo-270360.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/270360/pexels-photo-270360.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A global program that pairs students with open-source mentors. Work on meaningful projects for 12+ weeks and receive a stipend from Google.',
    duration: '3 months (May - August)',
    eligibility: 'Students 18+ enrolled in accredited institutions',
    programType: 'Global',
    participationLink: 'https://summerofcode.withgoogle.com',
    startDate: '2025-05-01',
    endDate: '2025-08-31',
    isActive: true
  },
  {
    id: '3',
    name: 'GirlScript Summer of Code',
    slug: 'girlscript-summer-of-code',
    organizer: 'GirlScript Foundation',
    logoImage: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A 3-month initiative promoting women in tech through open-source contributions. Learn, code, and win exciting prizes.',
    duration: '3 months (March - May)',
    eligibility: 'Open to all, especially women in tech',
    programType: 'Global',
    participationLink: 'https://gssoc.girlscript.tech',
    startDate: '2025-03-01',
    endDate: '2025-05-31',
    isActive: true
  },
  {
    id: '4',
    name: 'Hacktoberfest',
    slug: 'hacktoberfest',
    organizer: 'DigitalOcean',
    logoImage: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Celebrate open source in October by contributing to global repositories. Complete 4 pull requests and earn exclusive swag.',
    duration: 'October (annually)',
    eligibility: 'Open to everyone worldwide',
    programType: 'Global',
    participationLink: 'https://hacktoberfest.com',
    startDate: '2025-10-01',
    endDate: '2025-10-31',
    isActive: true
  },
  {
    id: '5',
    name: 'Kharagpur Winter of Code',
    slug: 'kharagpur-winter-of-code',
    organizer: 'IIT Kharagpur',
    logoImage: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=1200',
    description: 'A mentorship program by IIT Kharagpur for open-source beginners. Get guidance from experienced developers and contribute to real projects.',
    duration: '5 weeks (December - January)',
    eligibility: 'Students and beginners in open source',
    programType: 'Global',
    participationLink: 'https://kwoc.kossiitkgp.org',
    startDate: '2025-12-01',
    endDate: '2026-01-15',
    isActive: true
  },
  {
    id: '6',
    name: 'CodePeak',
    slug: 'codepeak',
    organizer: 'IIIT Kalyani',
    logoImage: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'An open-source competition helping students start their OSS journey. Work on diverse projects and build your GitHub profile.',
    duration: '6 weeks (January - February)',
    eligibility: 'College students',
    programType: 'Global',
    participationLink: 'https://codepeak.tech',
    startDate: '2026-01-15',
    endDate: '2026-02-28',
    isActive: true
  }
];

export const speakers: Record<string, Speaker[]> = {
  '1': [
    {
      id: 's1',
      eventId: '1',
      name: 'Sarah Chen',
      bio: 'Senior Software Engineer at Meta, React Core Team contributor with 10+ years of experience building scalable web applications.',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        twitter: 'https://twitter.com',
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      }
    }
  ],
  '3': [
    {
      id: 's2',
      eventId: '3',
      name: 'Michael Roberts',
      bio: 'Cloud Solutions Architect at AWS with expertise in distributed systems and microservices architecture.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      }
    }
  ]
};

export const eventSchedules: Record<string, EventSchedule[]> = {
  '1': [
    {
      id: 'sch1',
      time: '10:00 AM',
      activity: 'Opening & Introduction',
      description: 'Welcome and overview of the workshop',
      displayOrder: 0
    },
    {
      id: 'sch2',
      time: '10:30 AM',
      activity: 'React Server Components Deep Dive',
      description: 'Understanding RSC architecture and best practices',
      displayOrder: 1
    },
    {
      id: 'sch3',
      time: '12:00 PM',
      activity: 'Lunch Break',
      description: 'Networking and Q&A',
      displayOrder: 2
    },
    {
      id: 'sch4',
      time: '1:00 PM',
      activity: 'Hands-on Project',
      description: 'Build a production-ready app with modern React',
      displayOrder: 3
    },
    {
      id: 'sch5',
      time: '3:30 PM',
      activity: 'Performance Optimization',
      description: 'Suspense, concurrent features, and optimization techniques',
      displayOrder: 4
    },
    {
      id: 'sch6',
      time: '4:30 PM',
      activity: 'Closing & Certificates',
      description: 'Recap and certificate distribution',
      displayOrder: 5
    }
  ]
};
