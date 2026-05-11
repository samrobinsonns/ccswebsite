/** Shared broadband copy for hub + business page (single source of truth). */

export const businessInternetProducts = [
  {
    id: "low-cost",
    title: "Low-cost business broadband",
    description:
      "Ideal for small companies that need secure, professional broadband that can grow with you.",
    features: [
      "From £13.50 per month",
      "Download speeds up to 40Mb/s",
      "Suitable for small teams",
      "Static IP address included",
      "Business-grade SLA",
      "UK-based support",
    ],
  },
  {
    id: "fttc",
    title: "FTTC business broadband",
    description:
      "Fibre to the cabinet on Openreach infrastructure - fast, contended access where cabinet fibre is live.",
    features: [
      "Download speeds up to 80Mb/s",
      "Upload speeds up to 20Mb/s",
      "Fast provisioning",
      "IP addresses available",
      "Optional 4G / 5G backup",
      "Upgrade path to Ethernet or leased line",
    ],
  },
  {
    id: "llu",
    title: "LLU broadband",
    description:
      "Local Loop Unbundled - our kit in the exchange for better sync, diagnostics and contention control than plain resale.",
    features: [
      "Full LLU ADSL2+ speeds where available",
      "Uncontended options on qualifying products",
      "Enhanced SLA",
      "Static IP addresses",
      "Low latency - strong with VoIP and VPN",
      "Engineering escalation to CCS NOC",
    ],
  },
  {
    id: "managed",
    title: "Managed broadband",
    description:
      "We monitor and maintain the tail proactively so issues are caught before they hit your team.",
    features: [
      "24/7 network monitoring",
      "Proactive fault resolution",
      "Dedicated account manager",
      "Monthly performance reports",
      "SLA-backed service",
      "Scalable bandwidth options",
    ],
  },
  {
    id: "sdsl",
    title: "SDSL",
    description:
      "Symmetric DSL for equal upload and download - useful for light hosting, VoIP-heavy sites and hybrid workers.",
    features: [
      "Symmetric upload and download",
      "Speeds up to 2Mb/s symmetric (product dependent)",
      "Contention-free options",
      "Business SLA included",
      "Low latency",
    ],
  },
  {
    id: "high-speed",
    title: "High-speed business internet",
    description:
      "For larger sites that need more headroom, resilience options and enhanced network management.",
    features: [
      "Download speeds up to 80Mb/s (access dependent)",
      "Multiple users and VLAN-ready designs",
      "Failover options available",
      "Enterprise support tiers",
      "Enhanced change management",
    ],
  },
] as const;

export const homeBroadbandPlans = [
  {
    id: "cheap",
    badge: "Sale" as const,
    badgeVariant: "orange" as const,
    title: "Cheap home broadband",
    price: "From £15/mo",
    description:
      "Reliable connectivity at a straightforward price - get online without overpaying.",
    features: [
      "Download speeds up to 40Mb/s",
      "Unlimited usage",
      "Free static IP address",
      "No setup fee on selected plans",
      "UK-based customer support",
    ],
  },
  {
    id: "high-speed",
    badge: "New" as const,
    badgeVariant: "blue" as const,
    title: "High-speed home",
    price: "From £25/mo",
    description:
      "Fibre-led packages for busy households, streaming and home working.",
    features: [
      "Download speeds up to 80Mb/s",
      "Unlimited usage",
      "Free static IP address",
      "Suitable for multiple devices",
      "Low latency",
    ],
  },
  {
    id: "unlimited",
    badge: "Sale" as const,
    badgeVariant: "orange" as const,
    title: "Unlimited home broadband",
    price: "From £20/mo",
    description:
      "Unlimited usage without aggressive traffic shaping on qualifying products.",
    features: [
      "Truly unlimited downloads",
      "Download speeds up to 80Mb/s",
      "Free static IP address",
      "Ideal for streaming and gaming",
      "24/7 support",
    ],
  },
] as const;

export const broadbandHubCategories = [
  {
    title: "Home & residential",
    description:
      "Straightforward packages with static IP options - ideal for families and home workers.",
    href: "/broadband/home",
    accent: "from-blue-600 to-blue-700",
  },
  {
    title: "Business internet",
    description:
      "FTTC, LLU, managed tails and SDSL on one page - compare plans and read how each access type fits.",
    href: "/broadband/business",
    accent: "from-slate-800 to-slate-900",
  },
  {
    title: "Leased lines & Ethernet",
    description:
      "Uncontended fibre, EFM, MPLS, metro Ethernet and VPN - engineered for SLAs and symmetry.",
    href: "/broadband/leased-lines",
    accent: "from-emerald-600 to-emerald-800",
  },
  {
    title: "Leeds full fibre",
    description:
      "Local full-fibre build and published leased-line tiers for businesses across Leeds postcodes.",
    href: "/broadband/leeds-fibre",
    accent: "from-sky-600 to-blue-800",
  },
  {
    title: "Venue Wi-Fi",
    description:
      "Guest and staff Wi-Fi for hospitality and retail - segregated SSIDs, Wi-Fi 6 and optional backup.",
    href: "/broadband/wifi",
    accent: "from-violet-600 to-violet-800",
  },
] as const;
