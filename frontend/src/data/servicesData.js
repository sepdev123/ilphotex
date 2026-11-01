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
} from 'react-icons/fa';

export const ORANGE = '#FF6B00';

export const serviceCategories = [
  {
    id: 'ict',
    title: 'ICT Department',
    slug: 'ict',
    icon: FaLaptopCode,
    color: 'bg-[#0879C9]',
    image: '/ilphotex.jpg',
    description:
      'Modern ICT solutions including website development, software engineering, mobile applications, graphic design, networking, and digital marketing. We leverage cutting-edge technology to solve complex business challenges.',
    items: [
      { name: 'Website Development', path: '/ict/website-development', icon: FaGlobe },
      { name: 'Software & System Development', path: '/ict/software-development', icon: FaLaptopCode },
      { name: 'Mobile Application', path: '/ict/mobile-application', icon: FaMobileAlt },
      { name: 'Graphic Design & Branding', path: '/ict/graphic-design', icon: FaPaintBrush },
      { name: 'Computer Repair & IT Support', path: '/ict/computer-repair', icon: FaShieldAlt },
      { name: 'Networking & CCTV Installation', path: '/ict/networking-cctv', icon: FaNetworkWired },
      { name: 'Digital Marketing', path: '/ict/digital-marketing', icon: FaBullhorn },
      { name: 'Hosting & Maintenance', path: '/ict/hosting-maintenance', icon: FaServer },
      { name: 'ICT Training', path: '/ict/ict-training', icon: FaChalkboardTeacher },
      { name: 'AI Assistant', path: '/ict/ai-assistant', icon: FaLaptopCode },
      { name: 'Automation System', path: '/ict/automation-system', icon: FaServer },
    ],
  },
  {
    id: 'education',
    title: 'Education Services',
    slug: 'education',
    icon: FaSchool,
    color: 'bg-[#173A9B]',
    image: '/sepa.jpg',
    description:
      'Comprehensive education solutions covering school uniforms, books and supplies, printing services, school branding, websites, management systems, teacher training, and computer supplies.',
    items: [
      { name: 'School Uniforms & Sportswear', path: '/education/school-uniforms', icon: FaSchool },
      { name: 'Books, Notebooks & School Supplies', path: '/education/books-supplies', icon: FaBook },
      { name: 'Printing & Customized Materials', path: '/education/printing-materials', icon: FaPrint },
      { name: 'School Branding', path: '/education/school-branding', icon: FaPaintBrush },
      { name: 'School Website', path: '/education/school-website', icon: FaGlobe },
      { name: 'School Management System', path: '/education/school-management-system', icon: FaServer },
      { name: 'Teacher & Student Training', path: '/education/training', icon: FaChalkboardTeacher },
      { name: 'Education Support Services', path: '/education/support-services', icon: FaShieldAlt },
      { name: 'Computer Supply', path: '/education/computer-supply', icon: FaLaptopCode },
    ],
  },
  {
    id: 'transport',
    title: 'Transport Services',
    slug: 'transport',
    icon: FaTruck,
    color: 'bg-[#2563EB]',
    image: '/ilphotex1.jpg',
    description:
      'Reliable transport solutions including school transport, car and bus hire, delivery services, event transport, tours and travel, and comprehensive logistics support.',
    items: [
      { name: 'School Transport', path: '/transport/school-transport', icon: FaTruck },
      { name: 'Car & Bus Hire', path: '/transport/vehicle-hire', icon: FaBus },
      { name: 'Delivery Services', path: '/transport/delivery-services', icon: FaTruck },
      { name: 'Event Transport', path: '/transport/event-transport', icon: FaRoute },
      { name: 'Tours & Travel', path: '/transport/tours-travel', icon: FaMapMarkedAlt },
      { name: 'Logistics Services', path: '/transport/logistics-services', icon: FaChartLine },
    ],
  },
  {
    id: 'business',
    title: 'Business Services',
    slug: 'business',
    icon: FaBriefcase,
    color: 'bg-[#4338CA]',
    image: '/ilphotex2.jpg',
    description:
      'End-to-end business solutions including marketing & promotion, branding, consultancy, online business support, training, development solutions, and digital marketing.',
    items: [
      { name: 'Marketing & Promotion', path: '/business/marketing-promotion', icon: FaBullhorn },
      { name: 'Business Branding', path: '/business/business-branding', icon: FaPaintBrush },
      { name: 'Business Consultancy', path: '/business/consultancy', icon: FaChartLine },
      { name: 'Online Business Support', path: '/business/online-business', icon: FaGlobe },
      { name: 'Business Training', path: '/business/business-training', icon: FaChalkboardTeacher },
      { name: 'Business Development Solution', path: '/business/business-development', icon: FaHandshake },
      { name: 'Digital Marketing', path: '/business/digital-marketing', icon: FaBullhorn },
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
