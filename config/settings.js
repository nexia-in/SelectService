/**
 * Nexia Virtual Desk — Configuration
 * Edit values here only. All other files read from NEXIA_CONFIG.
 */
const NEXIA_CONFIG = {
  companyName: "Nexia Virtual Desk",
  tagline: "Your Online Application Supporting Team",
  badgeText: "✨ Trusted for 16 Years of Service",
  whatsappNumber: "919961850698",
  unlockUrl: "https://nexia-in.github.io/WelcomCustomer/",
  footer: {
    createdBy: "Created by Technical Wing",
    location: '"Nexia.in Olarikkara"',
    copyright: "Copyright © 2009–2026",
    brandLine: "Nexia Virtual Desk"
  },
  services: {
    profile: [
      "ATS CV",
      "Resume",
      "Biodata",
      "Portfolio",
      "LinkedIn Profile",
      "Cover Letter",
      "Other services"
    
      
    ],
    application: [
      "Jobs",
      "Educational Applications",
      "Government Certificates",
      "University Certificates",
      "Passport Services",
      "Other Online Services"
    ]
  },
  verification: {
    countdownMinutes: 10,
    timeoutMessage:
      "If you haven't received your Nexia Verification Code within 10 minutes, our service representative will contact you as soon as possible."
  },
  storageKey: "nexia_customer_data"
};

Object.freeze(NEXIA_CONFIG);
Object.freeze(NEXIA_CONFIG.footer);
Object.freeze(NEXIA_CONFIG.services);
Object.freeze(NEXIA_CONFIG.verification);
