import { BoardMember, ProgramItem, FaqItem, BlogPost, TestimonialItem } from '../types';

export const SITE_INFO = {
  name: 'Tola Solutions, Inc.',
  tagline: 'Empowering Youth. Uplifting Communities.',
  mission:
    'TOLA Solutions connects youth and families with meaningful resources that support life-skills training, personal development, and community engagement. Through peer mentoring, after-school mentoring, homework assistance, and youth development opportunities, we help young people build confidence, develop important life skills, and pursue positive paths for the future.',
  aboutIntro:
    'TOLA Solutions Inc. is a community-based 501(c)(3) youth mentoring organization supporting youth and families across Central Florida through peer mentorship, life-skills training, and community engagement.',
  structureDisclaimer:
    'Our Structure: TOLA Solutions Inc. is a community-based 501(c)(3) youth mentoring organization. We are not a school, university, or accredited educational institution.',
  phonePrimary: '(386) 259-5542',
  phoneSecondary: '386-880-4106',
  email: 'info@tolasolutions.org',
  address: '1376 Polk Avenue, Deltona, FL 32738',
  ein: '93-4080304',
  location: '1376 Polk Avenue, Deltona, FL 32738',
  serviceArea: 'Central Florida (Volusia, Lake, and Seminole Counties)',
  logoUrl:
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop/YZ9j5nj300t27Mgr/img_2928-YZ9jq1yO3MC45Xz8.png',
  faviconUrl:
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=192,h=192,fit=crop,f=png/YZ9j5nj300t27Mgr/1000012791-YBgbnr4GO7t5ZPjR.png',
  zeffyDonationUrl:
    'https://www.zeffy.com/en-US/donation-form/tola-solutions-community-impact-fund',
  zeffyEmbedUrl:
    'https://www.zeffy.com/embed/donation-form/tola-solutions-community-impact-fund',
  notificationEmail: 'info@tolasolutions.org',
  googleFormEmbedUrl: '', // Optional Google Form URL (e.g. https://docs.google.com/forms/d/e/.../viewform?embedded=true)
};

export const BOARD_MEMBERS: BoardMember[] = [
  {
    name: 'Quatrilya Mathis-Hall',
    role: 'Founder / President',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1024,fit=crop/YZ9j5nj300t27Mgr/c3fa587f-f519-4fba-b9b5-0710dded364f.png-YNq210V21ZFXzBve.png',
    bio: [
      'Quatrilya Mathis-Hall is a dedicated human services professional, entrepreneur, and nonprofit leader with more than 21 years of caregiving experience. She is a Certified Nursing Assistant (CNA) and holds an Associate of Science Degree in Early Childhood Education from Seminole State College, along with specialized certification in special needs services.',
      'Prior to entrepreneurship, Quatrilya served as a Paraprofessional IV with Volusia County Schools, where she worked directly with youth with intellectual and developmental disabilities for over four years.',
      'In 2018, she founded Touch of Love Agency (TOLA) and became a provider through Agency for Persons with Disabilities (APD). Through her agency, she provides Personal Supports, Life Skills Development, Respite, and Residential Habilitation services to individuals with intellectual and developmental disabilities, with a strong focus on compassionate care, independence, and community inclusion.',
    ],
  },
  {
    name: 'Bernard Mathis Sr.',
    role: 'Vice President',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1069,fit=crop/YZ9j5nj300t27Mgr/img_3005-mePJRewxpWI21p5b.jpg',
    bio: [
      'Bernard Mathis, a Lake Sumter State College alumnus, later studied accounting and small business management in Los Angeles, CA. A licensed real estate broker in Florida for over 20 years, he owns Bernard Mathis Real Estate Services in Leesburg, serving the central Florida area with a passion for helping families achieve home-ownership.',
      'As President and co-owner of Anna Mathis Property Preservation, LLC (AMPP), he has partnered with the City of Leesburg and the CDC of East Leesburg to restore residential and commercial properties, including historic Mike & Pine Streets.',
      'Self-driven and community-focused, Bernard is dedicated to leaving his community better than he found it, guided by his motto, “Let’s get it done,” and his philosophy, “Let’s do it right the first time and save time and resources.”',
    ],
  },
  {
    name: 'Kathy Newkirk-Pierre Paul',
    role: 'Treasurer',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1214,fit=crop/YZ9j5nj300t27Mgr/img_2962-m7Vb6lK2pgHx7jO7.jpg',
    bio: [
      "Kathy Newkirk-Pierre Paul has a bachelor's degree in Sociology. Her 22 years of experience working with youth with exceptionalities and developmental differences includes Head Start / Early Head Start, behavioral therapy, and her role as a Varying Exceptionality educator.",
      "Kathy's background knowledge with problem solving, innovative ideas, and teamwork skills made her the perfect choice to wholeheartedly accept the duties of Director of the Children's Department, Member of the Board of Directors and the Financial Assistant at her church, Equipping Center International Church.",
      'Kathy brings her integrity and confidentiality to the position of treasurer for the non-profit organization, TOLA Solutions Inc. to keep the organization on track financially.',
    ],
  },
  {
    name: 'Vanessa Little',
    role: 'Secretary',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=800/YZ9j5nj300t27Mgr/screenshot-2026-03-12-at-5.07.00a-pm-RXKHPQ1JxLOFYGqC.png',
    imagePosition: 'object-top',
    bio: [
      'As the Secretary of TOLA Solutions Inc, Vanessa Little brings a unique blend of human services knowledge, professional expertise, and a deep passion for making positive impacts on youth and communities with various exceptionalities.',
      'With a Bachelor’s degree in Psychology from Florida A & M University, Florida Department of Education ESE K-12 educator certification, a background as a behavior therapist, and experience as a life coach, Vanessa Little is dedicated to fostering growth, understanding, and support within the organization.',
      'Vanessa plays a crucial role in ensuring the smooth functioning of the organization, contributing valuable insights, facilitating effective communication, and aligning organizational strategies with the well-being of the youth and communities served.',
    ],
  },
  {
    name: 'Ira P. Hall Jr.',
    role: 'Board Member',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=874,fit=crop/YZ9j5nj300t27Mgr/70a13faa-2425-40e7-bbe9-73897aa6ba59.png-YleQ8JGyZbilwz0v.jpg',
    bio: [
      'Ira P Hall Jr is a skilled auto detail manager with over 30 years’ experience managing and training people to perform and complete their jobs at the highest level of craftsmanship.',
      'He possesses a strong understanding of operations, scheduling, resource management, and team motivation.',
      'What Ira brings to this organization as an active board member is his enduring dedication to hard work, mentorship, and lifting up the community.',
    ],
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'youth-development',
    title: 'Youth Development Programs',
    subtitle: 'Leadership, Mentorship, & Personal Growth',
    description:
      'Our youth development programs focus on building life skills, leadership, and confidence through mentorship, enriching activities, and community engagement. Participants are paired with positive mentors who guide them in building self-esteem, setting healthy goals, navigating social relationships, and preparing for lifelong responsibility.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=543,fit=crop/YZ9j5nj300t27Mgr/istockphoto-178419627-612x612-mp8JZR3xbZCqnrG4.jpg',
    highlights: [
      'One-on-one and small group peer mentorship',
      'Life skills training and emotional resilience',
      'Goal-setting workshops and self-advocacy',
      'Safe, inclusive environment for all developmental abilities',
    ],
  },
  {
    id: 'enrichment-programs',
    title: 'After-School Mentoring & Smart Skills Building',
    subtitle: 'Peer Mentoring, Homework Assistance, & Life Skills',
    description:
      'TOLA Solutions is expanding its programs to include peer mentoring, homework assistance, life-skills training, and youth enrichment activities designed to support youth and families across Central Florida. These programs provide safe spaces for personal growth, study skills workshops, and positive encouragement, helping young people develop the confidence and practical tools they need to thrive.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1058,fit=crop/YZ9j5nj300t27Mgr/screenshot-2025-08-12-at-3.29.54a-pm-AR03xo6q1PSkaoa9.png',
    highlights: [
      'Individualized peer mentoring & homework assistance',
      'Adaptive approaches supporting diverse developmental abilities',
      'Study skills workshops, reading enrichment, and practical math practice',
      'Access to life-skills training, interactive enrichment tools, and collaborative projects',
    ],
  },
  {
    id: 'community-engagement',
    title: 'Community Engagement & Inclusion',
    subtitle: 'Connection, Inclusion, & Social Empowerment',
    description:
      'We create joyful, enriching opportunities for youth to connect, collaborate, and participate in positive community experiences. From inclusive social gatherings like our signature "Sneakers & Smiles" event to volunteer service projects, we foster deep community roots and meaningful friendships.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=922,fit=crop/YZ9j5nj300t27Mgr/807331319172908570-mnlJjVyvM1s9We2K.jpeg',
    highlights: [
      'Inclusive community gatherings (e.g., Sneakers & Smiles)',
      'Social outings, peer friendship building, and teamwork activities',
      'Parent and caregiver support networking',
      'Partnerships with Central Florida community centers, faith-based groups, and civic organizations',
    ],
  },
];

export const FINANCIAL_ALLOCATION = [
  {
    category: 'Direct Youth Programs & Mentorship',
    percentage: 85,
    description:
      'Peer mentorship hours, study skills and homework assistance materials, life-skills training workshops, and individual developmental support.',
    color: '#0791AE',
  },
  {
    category: 'Community Inclusion & Events',
    percentage: 10,
    description:
      'Inclusive community gatherings like "Sneakers & Smiles," family engagement days, and sensory-friendly participant supplies.',
    color: '#D2A933',
  },
  {
    category: 'Administration & Operational Integrity',
    percentage: 5,
    description:
      'Compliance, volunteer background clearances, fiscal transparency, platform security, and required nonprofit filings.',
    color: '#49B7C9',
  },
];

export const COMMUNITY_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'As a parent of a neurodivergent youth, finding an environment where my son is treated with genuine patience and respect was life-changing. His peer mentor helps him tackle homework without frustration, and he looks forward to every single session.',
    author: 'Kimberly R.',
    role: 'Parent of Program Participant',
    affiliation: 'Deltona, FL',
  },
  {
    quote:
      'Mentoring at TOLA Solutions has shown me the true power of showing up consistently. Watching mentees gain confidence, build social skills, and express their goals with a smile is the most rewarding commitment in my week.',
    author: 'Marcus T.',
    role: 'Volunteer Peer Mentor',
    affiliation: 'Central Florida Volunteer',
  },
  {
    quote:
      'TOLA Solutions fills an essential need across Volusia and Seminole counties. Their team is dedicated, transparent, and passionately committed to providing safe, joyful spaces for youth who are often overlooked.',
    author: 'Pastor David S.',
    role: 'Community Outreach Partner',
    affiliation: 'Faith & Civic Alliance',
  },
];

export const ORGANIZATION_FAQS: FaqItem[] = [
  {
    question: 'What is the primary mission of TOLA Solutions Inc.?',
    answer:
      'TOLA Solutions Inc. is an official 501(c)(3) nonprofit youth mentoring organization. Our primary mission is connecting youth and families with meaningful resources that support life-skills training, personal development, and community engagement through peer mentoring and homework assistance.',
  },
  {
    question: 'Is TOLA Solutions an accredited school or tutoring agency?',
    answer:
      'No. TOLA Solutions Inc. is a community-based 501(c)(3) youth mentoring organization. We are not a school, university, or accredited educational institution. Our programs emphasize peer mentoring, life-skills enrichment, and community inclusion.',
  },
  {
    question: 'Who is eligible to participate in TOLA Solutions programs?',
    answer:
      'Our programs are open to youth and young adults across Central Florida, with specialized support for individuals experiencing developmental disabilities, neurodivergence, or mental health hurdles.',
  },
  {
    question: 'How are donations and grant funds utilized?',
    answer:
      'We maintain strict financial transparency: 85% of all funds directly support youth mentorship, homework assistance, and life-skills workshops; 10% supports inclusive community events like Sneakers & Smiles; and 5% maintains administrative and operational governance.',
  },
  {
    question: 'How can I verify your 501(c)(3) tax-exempt status?',
    answer:
      'TOLA Solutions Inc. is a registered public charity with the IRS. Our Federal Employer Identification Number (EIN) is 93-4080304. Contributions are fully tax-deductible to the extent permitted by law.',
  },
  {
    question: 'How do you ensure safety and security in your programs?',
    answer:
      'All volunteer mentors undergo thorough background screenings and complete orientation on safe youth engagement. Our programs operate in supervised, inclusive environments with parent and caregiver collaboration.',
  },
];

export const DONATION_FAQS: FaqItem[] = [
  {
    question: 'How do I donate?',
    answer:
      'Click the donation link to visit our secure community partner page on Zeffy, or choose one of our giving tiers. It takes less than two minutes and 100% of your donation goes directly to supporting our youth programs with zero platform processing fees.',
  },
  {
    question: 'Is my donation secure?',
    answer:
      'Yes, donations go through Zeffy, a trusted non-profit payment platform equipped with bank-grade 256-bit encryption and strict security compliance to ensure your information is safe.',
  },
  {
    question: 'Can I donate anonymously?',
    answer:
      'Absolutely! You can choose to keep your name and identity private when submitting your donation.',
  },
  {
    question: 'Where do donations go?',
    answer:
      'Funds directly support community youth programs in Central Florida, including peer mentoring sessions, life-skills workshops, volunteer mentor training, and safe inclusive community events like Sneakers & Smiles.',
  },
  {
    question: 'Who can I contact for help or questions about giving?',
    answer:
      'Please reach out via our contact form on the site, call us at (386) 259-5542, or email us at info@tolasolutions.org.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'sneakers-and-smiles-central-florida',
    title: 'Sneakers & Smiles: An Evening of Inclusion & Joy for the Special Needs Community',
    date: 'February 2025',
    category: 'Community Events',
    excerpt:
      'TOLA Solutions co-hosts Sneakers & Smiles, bringing music, dancing, laughter, and connection to youth, families, friends, and caregivers in Central Florida.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,h=1153,fit=crop/YZ9j5nj300t27Mgr/022625_disability2-1536x922-AoPJM94pN7C2EenG.jpg',
    readTime: '4 min read',
    content: [
      'Inclusion is at the very heart of everything we do at TOLA Solutions. Our signature event, "Sneakers & Smiles," was created to celebrate individuals with special needs, their families, caregivers, and community allies.',
      'The event featured an unforgettable evening of music, dancing, delicious food, prizes, and pure joy. Participants put on their favorite sneakers, stepped onto the dance floor, and shared genuine moments of belonging.',
      'Events like Sneakers & Smiles remind us that community connection is vital for mental health and personal development. We extend heartfelt thanks to all our volunteers, donors, and community partners who made this magical evening possible.',
    ],
  },
  {
    id: 'power-of-mentorship',
    title: 'Empowering Youth: The Transformative Power of Dedicated Mentorship',
    date: 'January 2025',
    category: 'Youth Empowerment',
    excerpt:
      'How pairing young individuals facing developmental or mental health challenges with caring mentors builds confidence, resilience, and lifelong skills.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=543,fit=crop/YZ9j5nj300t27Mgr/istockphoto-178419627-612x612-mp8JZR3xbZCqnrG4.jpg',
    readTime: '5 min read',
    content: [
      'Every young person deserves to have someone in their corner who believes in their strengths and listens to their hopes. For at-risk youth and individuals with exceptionalities, positive role models are often the catalyst for transformative breakthroughs.',
      'Through structured mentorship, our youth learn how to express themselves constructively, navigate life challenges, manage daily emotions, and explore career possibilities.',
      'Quatrilya Mathis-Hall, Founder and President, notes: "When a mentor shows up consistently, youth begin to realize that their diagnosis or circumstances do not define their future. Their potential is limitless."',
    ],
  },
  {
    id: 'expanding-community-programs',
    title: 'Expanding Horizons: Youth Mentoring & Life-Skills Programs Coming to Deltona & Beyond',
    date: 'December 2024',
    category: 'Program Updates',
    excerpt:
      'TOLA Solutions announces expanded peer mentoring, homework assistance, and life-skills workshops for youth and young adults in Volusia and Lake counties.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=610,fit=crop/YZ9j5nj300t27Mgr/img_2849-dOqD5P5nG7SDQVk1.jpeg',
    readTime: '3 min read',
    content: [
      'We are thrilled to announce new expansions to our community youth programming across Central Florida. Recognizing that traditional environments can sometimes be challenging for young people with diverse developmental needs, we are launching tailored one-on-one and small group peer mentoring workshops.',
      'Our approach integrates positive role modeling with compassionate homework assistance and life-skills training, ensuring each young person develops essential daily living habits, communication, and emotional resilience at their own pace.',
      'Parents and caregivers interested in having their youth participate can submit an inquiry on our Get Involved page or contact us directly at info@tolasolutions.org.',
    ],
  },
];
