export interface ServiceFeature {
  title: string;
  description: string;
  features: string[];
  href: string;
  badge?: string;
}

export interface ServiceCard {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  href: string;
  icon: string;
}

export const heroServices: ServiceFeature[] = [
  {
    title: "Leased Lines",
    description: "High Speed and Secure Business Internet",
    features: [
      "Fast internet connectivity",
      "Highly secure internet lines",
      "Access for multiple users",
      "Infrastructure, design and installation",
      "Unlimited bandwidth available",
      "Unlimited speed and resilience",
      "Robust internet lines",
    ],
    href: "/broadband/leased-lines",
    badge: "New",
  },
  {
    title: "Fast Broadband Services",
    description: "Fast and Secure Connectivity",
    features: [
      "Fast internet connectivity",
      "Secure connections",
      "Support on multiple devices",
      "Leased line availability",
      "Unlimited bandwidth available",
      "Fibre broadband across the UK",
      "Managed SDSL and ADSL",
    ],
    href: "/broadband",
    badge: "Sale",
  },
  {
    title: "Business Network Solutions",
    description: "Bespoke Network Services",
    features: [
      "Managed networks",
      "Bespoke infrastructure design",
      "Managed firewall services",
      "Secure CCTV IP available",
      "Office network installation",
      "Mobile networks",
      "Custom internet solutions",
    ],
    href: "/networks",
  },
  {
    title: "Web Hosting Solutions",
    description: "Secure Web Hosting",
    features: [
      "Secure web hosting",
      "Rackspace services",
      "Colocation hosting",
      "Dedicated servers",
      "Domain name registration available",
      "SSL certificates",
      "UK data centres",
    ],
    href: "/hosting",
    badge: "Sale",
  },
  {
    title: "UK Data Hosting",
    description: "Highly Secure Data",
    features: [
      "Secure data services",
      "Managed exchange hosting",
      "FTP hosting services",
      "Hosted SharePoint",
      "Online file hosting",
      "Microsoft SBS",
      "UK data centres",
    ],
    href: "/hosting/dedicated-servers",
  },
  {
    title: "Managed Email Hosting",
    description: "Secure Email Management",
    features: [
      "Managed email services",
      "Anti-spam and antivirus protection",
      "SmarterMail webmail",
      "Mobile email access",
      "Managed Exchange hosting",
      "Reliable connectivity",
      "UK-based infrastructure",
    ],
    href: "/email",
  },
  {
    title: "Voice Over IP",
    description: "VOIP System Solutions",
    features: [
      "Hosted VOIP services",
      "VOIP handsets and hardware",
      "SIP Trunk lines",
      "Low-priced tariffs",
      "Secure phone calls",
      "Reliable connectivity",
      "Bespoke VOIP networks",
    ],
    href: "/voip",
  },
];

export const serviceCards: ServiceCard[] = [
  {
    title: "UK Broadband Services",
    subtitle: "Fast and secure connectivity",
    description: "Bespoke internet services including broadband and leased line solutions for business and residential customers.",
    features: ["FTTC & Fibre", "Leased Lines", "Business & Residential"],
    href: "/broadband",
    icon: "wifi",
  },
  {
    title: "Network Solutions",
    subtitle: "Bespoke infrastructure design",
    description: "Managed network services and infrastructure design for any size business, including firewall and security.",
    features: ["Managed Firewall", "CCTV IP", "Office Installation"],
    href: "/networks",
    icon: "server",
  },
  {
    title: "UK Hosting Services",
    subtitle: "Highly secure data services",
    description: "Reliable hosting solutions for web, data and cloud, backed by UK data centres and dedicated support.",
    features: ["Web Hosting", "Colocation", "Dedicated Servers"],
    href: "/hosting",
    icon: "cloud",
  },
  {
    title: "Email Hosting Services",
    subtitle: "Reliable and secure email",
    description: "Corporate email hosting with anti-spam protection, webmail access and managed Exchange solutions.",
    features: ["Anti-Spam", "Webmail", "Exchange Hosting"],
    href: "/email",
    icon: "mail",
  },
  {
    title: "Internet Phone Service",
    subtitle: "Reduce call costs by 90%",
    description: "Hosted VoIP services with SIP trunks, bespoke handsets, and low-cost tariffs for businesses of all sizes.",
    features: ["SIP Trunks", "VoIP Handsets", "Low Tariffs"],
    href: "/voip",
    icon: "phone",
  },
];

export const featuredServices = [
  {
    title: "UK Leased Lines",
    description: "Get the fastest and most secure connectivity available, ensuring that your company offers reliable and secure services to your customers.",
    href: "/broadband/leased-lines",
  },
  {
    title: "UK Hosting Services",
    description: "Secure your business data with CCS Leeds safe and reliable hosting solutions for data, the web and cloud.",
    href: "/hosting",
  },
  {
    title: "Colocation",
    description: "Access your data securely from anywhere in the world and safeguard it against any kind of disaster with CCS Leeds colocation services.",
    href: "/hosting/colocation",
  },
  {
    title: "Email Hosting Services",
    description: "Corporate email hosting with secure email access for all your users worldwide on all devices.",
    href: "/email",
  },
  {
    title: "Webmail Hosting",
    description: "Access your emails from anywhere in the world and on any device with webmail hosting from CCS Leeds.",
    href: "/email/webmail",
  },
];

export const highlightedServices = [
  {
    title: "UK Business Broadband",
    description:
      "Taking your business online can sometimes be a huge drain on company finances, especially for smaller businesses. CCS Leeds UK business broadband is an ideal solution that is both low cost and highly reliable.",
    href: "/broadband/business",
  },
  {
    title: "Company Website Hosting",
    description:
      "Fully managed high quality web site hosting packages from CCS Leeds provide innovative company web site hosting solutions, with the highest spec modern technology has to offer.",
    href: "/hosting/web-hosting#company",
  },
  {
    title: "Residential Broadband",
    description:
      "CCS Leeds have great deals on residential DSL and broadband solutions. For reliable and secure home broadband at bargain prices in the UK, with options available from starter DSL packages.",
    href: "/broadband/home",
  },
  {
    title: "Discount Web Hosting",
    description:
      "CCS Leeds website hosting service provides secure and reliable web hosting for small business and personal website hosting, including online support, secure web space and domain management services.",
    href: "/hosting/web-hosting#personal",
  },
];
