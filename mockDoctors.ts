export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualifications: string;
  experience: string;
  rating: number;
  reviews: number;
  fee: number;
  languages: string;
  nextSlot: string;
  regNo: string;
  keywords: string[];
  slots: {
    morning: string[];
    evening: string[];
  };
}

export const SPECIALTIES = [
  { id: '1', name: 'General Physician', icon: 'medkit-outline' as const, color: '#CCFBF1', tint: '#0F766E' },
  { id: '2', name: 'Dermatologist', icon: 'sparkles-outline' as const, color: '#FEF3C7', tint: '#B45309' },
  { id: '3', name: 'Pediatrician', icon: 'happy-outline' as const, color: '#DBEAFE', tint: '#1D4ED8' },
  { id: '4', name: 'Gynecologist', icon: 'heart-outline' as const, color: '#FCE7F3', tint: '#BE185D' },
  { id: '5', name: 'Cardiologist', icon: 'pulse-outline' as const, color: '#FEE2E2', tint: '#B91C1C' },
  { id: '6', name: 'Dentist', icon: 'medical-outline' as const, color: '#E0E7FF', tint: '#4338CA' },
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Ananya Sharma',
    specialty: 'Dermatologist',
    qualifications: 'MBBS, MD (Dermatology)',
    experience: '12 yrs exp',
    rating: 4.9,
    reviews: 342,
    fee: 500,
    languages: 'English, Hindi, Marathi',
    nextSlot: 'Today, 10:30 AM',
    regNo: 'NMC-458291',
    keywords: ['skin', 'rash', 'acne', 'hair fall', 'itching', 'allergy'],
    slots: {
      morning: ['10:00 AM', '10:30 AM', '11:15 AM'],
      evening: ['05:00 PM', '05:45 PM', '06:30 PM'],
    },
  },
  {
    id: 'd2',
    name: 'Dr. Rajesh Kulkarni',
    specialty: 'General Physician',
    qualifications: 'MBBS, MD (Internal Medicine)',
    experience: '15 yrs exp',
    rating: 4.8,
    reviews: 518,
    fee: 400,
    languages: 'English, Hindi, Marathi',
    nextSlot: 'Today, 11:00 AM',
    regNo: 'MMC-201944',
    keywords: ['fever', 'cold', 'cough', 'headache', 'fatigue', 'body pain'],
    slots: {
      morning: ['09:30 AM', '11:00 AM', '11:30 AM'],
      evening: ['04:30 PM', '06:00 PM', '07:00 PM'],
    },
  },
  {
    id: 'd3',
    name: 'Dr. Priya Nair',
    specialty: 'Pediatrician',
    qualifications: 'MBBS, DCH, MD (Pediatrics)',
    experience: '10 yrs exp',
    rating: 4.9,
    reviews: 276,
    fee: 550,
    languages: 'English, Hindi, Malayalam',
    nextSlot: 'Today, 12:00 PM',
    regNo: 'KMC-662011',
    keywords: ['child', 'baby', 'kid fever', 'vaccination', 'newborn'],
    slots: {
      morning: ['10:00 AM', '12:00 PM', '12:30 PM'],
      evening: ['05:00 PM', '06:00 PM', '07:15 PM'],
    },
  },
  {
    id: 'd4',
    name: 'Dr. Vikram Deshmukh',
    specialty: 'Cardiologist',
    qualifications: 'MBBS, DM (Cardiology)',
    experience: '18 yrs exp',
    rating: 4.9,
    reviews: 410,
    fee: 800,
    languages: 'English, Hindi, Marathi',
    nextSlot: 'Today, 04:00 PM',
    regNo: 'MMC-118203',
    keywords: ['heart', 'chest pain', 'bp', 'blood pressure', 'palpitations'],
    slots: {
      morning: ['10:30 AM', '11:45 AM'],
      evening: ['04:00 PM', '05:30 PM', '06:45 PM'],
    },
  },
  {
    id: 'd5',
    name: 'Dr. Sneha Patel',
    specialty: 'Gynecologist',
    qualifications: 'MBBS, MS (OB-GYN)',
    experience: '11 yrs exp',
    rating: 4.8,
    reviews: 295,
    fee: 600,
    languages: 'English, Hindi, Gujarati',
    nextSlot: 'Today, 05:15 PM',
    regNo: 'GMC-330912',
    keywords: ['pregnancy', 'periods', 'pcos', 'women health'],
    slots: {
      morning: ['09:45 AM', '11:15 AM'],
      evening: ['05:15 PM', '06:15 PM', '07:30 PM'],
    },
  },
  {
    id: 'd6',
    name: 'Dr. Rohan Verma',
    specialty: 'Dentist',
    qualifications: 'BDS, MDS (Orthodontics)',
    experience: '9 yrs exp',
    rating: 4.7,
    reviews: 184,
    fee: 350,
    languages: 'English, Hindi',
    nextSlot: 'Tomorrow, 10:00 AM',
    regNo: 'DDC-778120',
    keywords: ['tooth', 'toothache', 'gums', 'cavity', 'braces'],
    slots: {
      morning: ['10:00 AM', '11:00 AM', '12:00 PM'],
      evening: ['04:00 PM', '05:00 PM', '06:00 PM'],
    },
  },
];
