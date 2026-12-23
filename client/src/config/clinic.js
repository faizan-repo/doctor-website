/**
 * SINGLE SOURCE OF TRUTH for clinic details, doctor info, phone, hours,
 * location, emergency contacts, and services.
 *
 * IMPORTANT: Every value below is a clearly marked PLACEHOLDER.
 * Do NOT publish placeholder doctor credentials, phone numbers, addresses,
 * or map coordinates to production. Replace every placeholder before launch.
 */

export const clinicConfig = {
  isPlaceholder: true,

  clinic: {
    name: '[Clinic Name]',
    shortName: '[Clinic Name]',
    tagline: '[Short tagline — e.g., Family & General Medicine]',
    area: '[Area, City]',
  },

  doctor: {
    name: '[Dr. Full Name]',
    degree: '[Degree — e.g., MBBS, MD]',
    specialization: '[Specialization — e.g., General Physician]',
    experience: '[X+ years experience]',
    registrationNumber: '[Medical Reg. No. XXXXX]',
    languages: ['[Language 1]', '[Language 2]'],
    // Leave empty to display the labeled placeholder portrait.
    photoUrl: '',
    photoAlt: '[Dr. Full Name] — photo placeholder',
    bio: '[Replace with a short 2–3 sentence doctor introduction.]',
    problemsTreated: [
      'Fever & infections',
      'Diabetes care',
      'Blood pressure (BP)',
      'Thyroid disorders',
      'Routine health checkups',
      'Cough, cold & weakness',
    ],
  },

  contact: {
    // [PLACEHOLDER] Replace with verified clinic phone number.
    phoneDisplay: '+91 00000 00000',
    phoneTel: '+910000000000',
    // [PLACEHOLDER] Digits only with country code for https://wa.me/<number>.
    whatsappNumber: '910000000000',
    whatsappDefaultMessage:
      'Hello, I would like to check clinic availability today.',
  },

  hours: {
    timezone: 'Asia/Kolkata',
    // [PLACEHOLDER] Weekly clinic timings in 24-hour IST format (HH:MM).
    // Supports multiple shifts per day (e.g., morning and evening) or [].
    weekly: {
      monday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      tuesday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      wednesday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      thursday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      friday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      saturday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      sunday: [],
    },
    // Specific IST dates when the clinic is closed ('YYYY-MM-DD').
    // Example: ['2026-01-26', '2026-08-15']
    closedDates: [],
    // Set a non-empty message to mark the clinic as temporarily closed.
    // While set, the open status shows this message and hides next opening time.
    temporaryClosureMessage: '',
  },

  location: {
    addressLine1: '[Shop / Building No., Street Name]',
    landmark: '[Nearby Landmark]',
    cityStatePin: '[Area, City, State - 000000]',
    // [PLACEHOLDER] Replace coordinates and Google Maps URLs with the exact clinic pin.
    coordinates: {
      lat: 28.6139,
      lng: 77.209,
    },
    // Google Maps iframe embed URL (no API key required).
    mapEmbedUrl:
      'https://maps.google.com/maps?q=28.6139,77.2090&z=16&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=28.6139,77.2090',
  },

  emergency: {
    note: 'For severe or life-threatening symptoms, call emergency services immediately.',
    ambulanceNumber: '108',
    emergencyNumber: '112',
    nearestHospital: {
      name: '[Nearest Hospital Name]',
      distanceNote: '[Approx. X km / X min from clinic]',
      address: '[Hospital Address, Area]',
      // [PLACEHOLDER] Replace with nearest hospital emergency desk phone.
      phoneDisplay: '+91 00000 00001',
      phoneTel: '+910000000001',
      directionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=28.6139,77.2090',
    },
  },

  services: [
    {
      id: 'fever',
      title: 'Fever',
      shortDescription:
        'Evaluation and care for viral fever, seasonal infections, cough, cold, and body ache.',
      whenToVisit: 'Fever lasting more than a day, chills, sore throat, or sudden weakness.',
      whatsappMessage:
        'Hello, I would like to consult the doctor regarding fever.',
    },
    {
      id: 'diabetes',
      title: 'Diabetes',
      shortDescription:
        'Blood sugar monitoring, medication review, and practical lifestyle guidance.',
      whenToVisit: 'Routine sugar check, high or low readings, or follow-up care.',
      whatsappMessage:
        'Hello, I would like to consult the doctor regarding diabetes care.',
    },
    {
      id: 'bp',
      title: 'Blood Pressure (BP)',
      shortDescription:
        'Hypertension screening, blood pressure tracking, and ongoing management.',
      whenToVisit: 'Routine BP check, headaches, dizziness, or medicine adjustment.',
      whatsappMessage:
        'Hello, I would like to consult the doctor regarding blood pressure (BP).',
    },
    {
      id: 'thyroid',
      title: 'Thyroid',
      shortDescription:
        'Support for thyroid screening, lab report review, and follow-up treatment.',
      whenToVisit: 'Fatigue, unexplained weight change, or TSH report follow-up.',
      whatsappMessage:
        'Hello, I would like to consult the doctor regarding thyroid care.',
    },
    {
      id: 'health-checkup',
      title: 'Health Checkup',
      shortDescription:
        'Preventive consultation covering vitals, basic screening, and report discussion.',
      whenToVisit: 'Annual wellness visit or review of recent lab test reports.',
      whatsappMessage:
        'Hello, I would like to ask about a routine health checkup.',
    },
  ],
};
