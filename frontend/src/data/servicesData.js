import {
  FaSchool,
  FaLaptopCode,
  FaBus,
  FaBriefcase,
  FaBook,
  FaPrint,
  FaChalkboardTeacher,
  FaGlobe,
  FaMobileAlt,
  FaNetworkWired,
  FaServer,
  FaShieldAlt,
  FaTruck,
  FaRoute,
  FaMapMarkedAlt,
  FaChartLine,
  FaBullhorn,
  FaPaintBrush,
  FaHandshake,
  FaHome,
} from 'react-icons/fa';

export const ORANGE = '#FF6B00';

export const serviceCategories = [
  {
    id: 'ict',
    title: 'ICT Department',
    slug: 'ict',
    icon: FaLaptopCode,
    color: 'bg-[#0879C9]',
    image: '/ict-department-training.png',
    description:
      'Modern ICT solutions including website development, software engineering, mobile applications, graphic design, networking, and digital marketing. We leverage cutting-edge technology to solve complex business challenges.',
    items: [
      { name: 'Website Development', description: 'Build a professional, responsive website that presents your organization and helps customers find your services.', path: '/ict/website-development', icon: FaGlobe },
      { name: 'Software & System Development', description: 'Get software and digital systems designed around your organization’s workflows and day-to-day needs.', path: '/ict/software-development', icon: FaLaptopCode },
      { name: 'Mobile Application', description: 'Plan and develop a mobile app that makes your services and information easier for customers to access.', path: '/ict/mobile-application', icon: FaMobileAlt },
      { name: 'Graphic Design & Branding', description: 'Create a consistent visual identity with thoughtful graphic design, branding, and promotional materials.', path: '/ict/graphic-design', icon: FaPaintBrush },
      { name: 'Computer Repair & IT Support', description: 'Get help diagnosing computer issues, restoring equipment, and keeping your technology working reliably.', path: '/ict/computer-repair', icon: FaShieldAlt },
      { name: 'Networking & CCTV Installation', description: 'Set up dependable network connections and CCTV solutions suited to your premises and requirements.', path: '/ict/networking-cctv', icon: FaNetworkWired },
      { name: 'Digital Marketing', description: 'Reach the right audiences online with practical digital marketing and campaign support.', path: '/ict/digital-marketing', icon: FaBullhorn },
      { name: 'Hosting & Maintenance', description: 'Keep your website available and cared for with hosting, routine maintenance, and technical assistance.', path: '/ict/hosting-maintenance', icon: FaServer },
      { name: 'ICT Training', description: 'Build practical digital skills through ICT training tailored to learners, teams, and organizations.', path: '/ict/ict-training', icon: FaChalkboardTeacher },
      { name: 'AI Assistant', description: 'Explore an AI assistant configured to help answer questions and support common business tasks.', path: '/ict/ai-assistant', icon: FaLaptopCode },
      { name: 'Automation System', description: 'Simplify repeatable work by identifying processes that can be handled by a tailored automation system.', path: '/ict/automation-system', icon: FaServer },
    ],
  },
  {
    id: 'education',
    title: 'Education Services',
    slug: 'education',
    icon: FaSchool,
    color: 'bg-[#173A9B]',
    image: '/education-services.png',
    description:
      'Comprehensive education solutions covering school uniforms, books and supplies, printing services, school branding, websites, management systems, teacher training, and computer supplies.',
    items: [
      { name: 'School Uniforms & Sportswear', description: 'Get school uniforms and sportswear prepared to meet your school’s needs and identity.', path: '/education/school-uniforms', icon: FaSchool },
      { name: 'Books, Notebooks & School Supplies', description: 'Find books, notebooks, and essential learning supplies for students and classrooms.', path: '/education/books-supplies', icon: FaBook },
      { name: 'Printing & Customized Materials', description: 'Order printed and customized materials to support lessons, school activities, and communication.', path: '/education/printing-materials', icon: FaPrint },
      { name: 'School Branding', description: 'Give your school a consistent identity across its visual materials and branded resources.', path: '/education/school-branding', icon: FaPaintBrush },
      { name: 'School Website', description: 'Provide families and students with a clear online home for school information and updates.', path: '/education/school-website', icon: FaGlobe },
      { name: 'School Management System', description: 'Organize school information and everyday administrative work with a digital management system.', path: '/education/school-management-system', icon: FaServer },
      { name: 'Teacher & Student Training', description: 'Support teachers and students with practical training designed around learning goals.', path: '/education/training', icon: FaChalkboardTeacher },
      { name: 'Education Support Services', description: 'Get support planning and delivering the resources and services your learning community needs.', path: '/education/support-services', icon: FaShieldAlt },
      { name: 'Computer Supply', description: 'Equip classrooms and offices with computers and related technology for teaching and learning.', path: '/education/computer-supply', icon: FaLaptopCode },
    ],
  },
  {
    id: 'transport',
    title: 'Transport Services',
    slug: 'transport',
    icon: FaTruck,
    color: 'bg-[#2563EB]',
    image: '/transport-services.jpg',
    description:
      'Reliable transport solutions including school transport, car and bus hire, delivery services, event transport, tours and travel, and comprehensive logistics support.',
    items: [
      { name: 'School Transport', description: 'Arrange reliable transport solutions to help students travel between home and school.', path: '/transport/school-transport', icon: FaTruck },
      { name: 'Car & Bus Hire', description: 'Choose a vehicle hire option for individual, group, business, or planned trip requirements.', path: '/transport/vehicle-hire', icon: FaBus },
      { name: 'Delivery Services', description: 'Send goods and packages where they need to go with practical delivery support.', path: '/transport/delivery-services', icon: FaTruck },
      { name: 'Event Transport', description: 'Coordinate transport for event guests, staff, and participants according to your schedule.', path: '/transport/event-transport', icon: FaRoute },
      { name: 'Tours & Travel', description: 'Plan journeys and travel arrangements for groups, organizations, and individual travelers.', path: '/transport/tours-travel', icon: FaMapMarkedAlt },
      { name: 'Logistics Services', description: 'Get help coordinating transportation and logistics for your operational needs.', path: '/transport/logistics-services', icon: FaChartLine },
    ],
  },
  {
    id: 'business',
    title: 'Business Services',
    slug: 'business',
    icon: FaBriefcase,
    color: 'bg-[#4338CA]',
    image: '/business-services-team.png',
    description:
      'End-to-end business solutions including marketing & promotion, branding, consultancy, online business support, training, development solutions, and digital marketing.',
    items: [
      { name: 'Marketing & Promotion', description: 'Make your products and services more visible with marketing and promotional support.', path: '/business/marketing-promotion', icon: FaBullhorn },
      { name: 'Business Branding', description: 'Build a recognizable business identity across your brand, communications, and materials.', path: '/business/business-branding', icon: FaPaintBrush },
      { name: 'Business Consultancy', description: 'Get practical guidance to assess challenges, explore options, and plan your next steps.', path: '/business/consultancy', icon: FaChartLine },
      { name: 'Online Business Support', description: 'Develop your online presence and make it easier for customers to discover your business.', path: '/business/online-business', icon: FaGlobe },
      { name: 'Business Training', description: 'Strengthen business knowledge and workplace skills with focused training for your team.', path: '/business/business-training', icon: FaChalkboardTeacher },
      { name: 'Business Development Solution', description: 'Identify opportunities and plan practical improvements to support your business growth.', path: '/business/business-development', icon: FaHandshake },
      { name: 'Digital Marketing', description: 'Connect with customers online through digital channels and well-planned campaigns.', path: '/business/digital-marketing', icon: FaBullhorn },
    ],
  },
];

export const featuredServices = [
  ...serviceCategories,
  {
    id: 'academy-internship',
    title: 'Internship Program',
    slug: 'internship-program',
    href: '/academy/internship-program',
    actionLabel: 'Explore program',
    icon: FaChalkboardTeacher,
    color: 'bg-[#E11D48]',
    image: '/academy-gallery/academy-internship-community.png',
    description: 'Gain practical experience through hands-on training across key technology disciplines.',
    items: [
      { name: 'Software Development', path: '/academy/internship-program' },
      { name: 'Networking & Internet Technology', path: '/academy/internship-program' },
      { name: 'Computer Systems & Architecture', path: '/academy/internship-program' },
    ],
  },
  {
    id: 'property-sales',
    title: 'House & Plots of Land Selling Services',
    slug: 'property-sales',
    href: '/contact',
    actionLabel: 'Enquire about properties',
    icon: FaHome,
    color: 'bg-[#18866A]',
    image: '/property-sales.png',
    description: 'Enquire about houses and plots of land for sale through our property sales service.',
    items: [
      { name: 'Houses for sale', path: '/contact' },
      { name: 'Plots of land for sale', path: '/contact' },
      { name: 'Ask about property details', path: '/contact' },
    ],
  },
];

export const featuredImages = [
  '/ilphotex2.jpg',
  '/ilphotex3.jpg',
];

export const allServices = serviceCategories.reduce((acc, category) => {
  category.items.forEach((item) => {
    acc.push({ ...item, category, categoryTitle: category.title, categoryColor: category.color });
  });
  return acc;
}, []);
