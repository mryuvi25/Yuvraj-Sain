export const BUSINESS_INFO = {
  name: 'Choudhary Mobile Point Maroth',
  shortName: 'Choudhary Mobile Point',
  category: 'Mobile Phone Repair Shop',
  addressLine1: 'Main Bus Stand Maroth',
  addressLine2: 'Nawa, Rajasthan 341507, India',
  fullAddress: 'Main Bus Stand Maroth, Nawa, Rajasthan 341507, India',
  phoneDisplay: '+91 94149 85601',
  phoneHref: 'tel:+919414985601',
  hoursSummary: 'Every Day, 7:00 AM – 11:00 PM',
  hoursShort: 'Mon–Sun: 7 AM – 11 PM',
  googleRating: '4.0',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Choudhary+mobile+point+Maroth%2C+Main+Bus+Stand+Maroth%2C+Nawa%2C+Rajasthan+341507%2C+India',
  whatsappBaseUrl: 'https://wa.me/919414985601',
  defaultWhatsappMessage:
    'Hello Choudhary Mobile Point, I want to enquire about mobile repair services.',
  heroImage: '/src/assets/images/hero_smartphone_repair_1796288266875.jpg',
} as const;

export function buildWhatsAppUrl(message: string = BUSINESS_INFO.defaultWhatsappMessage): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface ServiceEnquiryItem {
  id: string;
  number: string;
  title: string;
  availabilityLabel: string;
  description: string;
  enquiryPrompt: string;
  iconName: 'smartphone' | 'monitor' | 'battery' | 'zap' | 'cpu' | 'headphones';
}

export const SERVICE_ENQUIRY_CATEGORIES: ServiceEnquiryItem[] = [
  {
    id: 'mobile-phone-repair',
    number: '01',
    title: 'Mobile Phone Repair',
    availabilityLabel: 'Ask for availability',
    description:
      'General smartphone inspection and hardware repair enquiries for Android and other mobile devices. Contact us to check service availability for your model.',
    enquiryPrompt:
      'Hello Choudhary Mobile Point, I want to enquire about Mobile Phone Repair availability for my phone.',
    iconName: 'smartphone',
  },
  {
    id: 'screen-repair',
    number: '02',
    title: 'Screen Repair',
    availabilityLabel: 'Ask for availability',
    description:
      'Enquire about cracked glass, display touch issues, or screen assembly replacement availability for your smartphone brand and model.',
    enquiryPrompt:
      'Hello Choudhary Mobile Point, I want to enquire about Screen Repair availability for my phone.',
    iconName: 'monitor',
  },
  {
    id: 'battery-replacement',
    number: '03',
    title: 'Battery Replacement',
    availabilityLabel: 'Ask for availability',
    description:
      'Facing fast battery drain or power drop-offs? Message or call to confirm replacement battery availability for your device.',
    enquiryPrompt:
      'Hello Choudhary Mobile Point, I want to enquire about Battery Replacement availability for my phone.',
    iconName: 'battery',
  },
  {
    id: 'charging-issues',
    number: '04',
    title: 'Charging Issues',
    availabilityLabel: 'Ask for availability',
    description:
      'Enquire about charging port inspection, loose cable connection checks, or slow charging troubleshooting assistance.',
    enquiryPrompt:
      'Hello Choudhary Mobile Point, I want to enquire about Charging Issues repair availability.',
    iconName: 'zap',
  },
  {
    id: 'software-troubleshooting',
    number: '05',
    title: 'Software Troubleshooting',
    availabilityLabel: 'Ask for availability',
    description:
      'Ask about assistance with system freezes, software errors, update issues, or device reset troubleshooting.',
    enquiryPrompt:
      'Hello Choudhary Mobile Point, I want to enquire about Software Troubleshooting availability.',
    iconName: 'cpu',
  },
  {
    id: 'mobile-accessories',
    number: '06',
    title: 'Mobile Accessories',
    availabilityLabel: 'Ask for availability',
    description:
      'Enquire before visiting regarding current availability of mobile phone accessories, chargers, cables, or protective items.',
    enquiryPrompt:
      'Hello Choudhary Mobile Point, I want to enquire about Mobile Accessories availability.',
    iconName: 'headphones',
  },
];

export interface OpeningHourRow {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, etc.
  hours: string;
}

export const WEEKLY_OPENING_HOURS: OpeningHourRow[] = [
  { day: 'Monday', dayIndex: 1, hours: '7:00 AM – 11:00 PM' },
  { day: 'Tuesday', dayIndex: 2, hours: '7:00 AM – 11:00 PM' },
  { day: 'Wednesday', dayIndex: 3, hours: '7:00 AM – 11:00 PM' },
  { day: 'Thursday', dayIndex: 4, hours: '7:00 AM – 11:00 PM' },
  { day: 'Friday', dayIndex: 5, hours: '7:00 AM – 11:00 PM' },
  { day: 'Saturday', dayIndex: 6, hours: '7:00 AM – 11:00 PM' },
  { day: 'Sunday', dayIndex: 0, hours: '7:00 AM – 11:00 PM' },
];

export interface VerifiedReason {
  title: string;
  description: string;
  detail: string;
}

export const WHY_VISIT_ITEMS: VerifiedReason[] = [
  {
    title: 'Located at Main Bus Stand, Maroth',
    description:
      'Conveniently situated at Main Bus Stand Maroth in Nawa, Rajasthan 341507 for local residents and commuters.',
    detail: 'Main Bus Stand Maroth',
  },
  {
    title: 'Daily Listed Opening Hours',
    description:
      'Listed open every day from Monday to Sunday, 7:00 AM to 11:00 PM for morning and late-evening enquiries.',
    detail: '7:00 AM – 11:00 PM',
  },
  {
    title: 'Direct Phone Contact',
    description:
      'Call directly to speak with the shop and confirm repair or accessory availability before making a trip.',
    detail: '+91 94149 85601',
  },
  {
    title: 'Easy Google Maps Directions',
    description:
      'Open verified turn-by-turn directions directly in Google Maps to reach the shop without confusion.',
    detail: 'One-tap navigation',
  },
];
