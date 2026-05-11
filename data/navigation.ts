export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Broadband",
    href: "/broadband",
    children: [
      { label: "Overview", href: "/broadband" },
      { label: "Home broadband", href: "/broadband/home" },
      { label: "Business internet", href: "/broadband/business" },
      { label: "UK leased lines", href: "/broadband/leased-lines" },
      { label: "EFM", href: "/broadband/leased-lines#efm" },
      { label: "MPLS architecture", href: "/broadband/leased-lines#mpls" },
      { label: "Metro Ethernet", href: "/broadband/leased-lines#metro-ethernet" },
      { label: "VPN solutions", href: "/broadband/leased-lines#vpn" },
      { label: "Venue Wi-Fi", href: "/broadband/wifi" },
      { label: "Leeds full fibre", href: "/broadband/leeds-fibre" },
    ],
  },
  {
    label: "Networks",
    href: "/networks",
    children: [
      { label: "Managed Firewall Services", href: "/networks/managed-firewall" },
      { label: "Firewall Network Security", href: "/networks/managed-firewall#standard" },
      { label: "Cisco Content Security", href: "/networks/managed-firewall#content-security" },
      { label: "Cisco IPS", href: "/networks/managed-firewall#cisco-ips" },
      { label: "Business Continuity", href: "/networks/business-continuity" },
      { label: "CCTV IP", href: "/networks/cctv" },
      { label: "Custom Internet Solutions", href: "/networks/custom-internet" },
      { label: "Wireless Internet Service", href: "/networks/wireless-internet" },
      { label: "Office Network Installation", href: "/networks/office-installation" },
      { label: "Regional Services", href: "/networks/regional-services" },
    ],
  },
  {
    label: "Hosting",
    href: "/hosting",
    children: [
      { label: "Web Hosting", href: "/hosting/web-hosting" },
      { label: "Data Hosting", href: "/hosting/data-hosting" },
      { label: "FTP Web Hosting", href: "/hosting/ftp-web-hosting" },
      { label: "Small Business Hosting", href: "/hosting/web-hosting#small-business" },
      { label: "Company Website Hosting", href: "/hosting/web-hosting#company" },
      { label: "Corporate Website Hosting", href: "/hosting/web-hosting#corporate" },
      { label: "Reseller Web Hosting", href: "/hosting/web-hosting#reseller" },
      { label: "Dedicated Server Solution", href: "/hosting/dedicated-servers" },
      { label: "Domain Name Registration", href: "/hosting/domains" },
      { label: "SSL Certificates", href: "/hosting/ssl-certificates" },
      { label: "UK Data Centres", href: "/hosting#data-centres" },
      { label: "Colocation", href: "/hosting/colocation" },
    ],
  },
  {
    label: "Email",
    href: "/email",
    children: [
      { label: "Email Hosting Services", href: "/email" },
      { label: "Anti-Spam Services", href: "/email/anti-spam" },
      { label: "Webmail Hosting", href: "/email/webmail" },
      { label: "SmarterMail Features", href: "/email/webmail#smartermail" },
      { label: "SmarterMail Security", href: "/email/webmail#smartermail-security" },
      { label: "Mobile Email", href: "/email/mobile-email" },
      { label: "Managed Exchange Hosting", href: "/email/managed-exchange" },
    ],
  },
  {
    label: "VoIP",
    href: "/voip",
    children: [
      { label: "VoIP overview", href: "/voip" },
      { label: "Hosted VoIP & SIP trunks", href: "/voip/hosted" },
      { label: "Home user VoIP", href: "/voip/hosted#home-user" },
      { label: "SIP trunks", href: "/voip/hosted#sip-trunks" },
      { label: "Hardware, tariffs & emergency", href: "/voip/hardware" },
    ],
  },
  {
    label: "Support",
    href: "/support",
    children: [
      { label: "Contact Us", href: "/support#contact" },
      { label: "Create a Ticket", href: "/support#ticket" },
      { label: "Network Status", href: "/support/status" },
      { label: "Services Login", href: "/support#login" },
      { label: "FAQ", href: "/support/faq" },
      { label: "Tutorials", href: "/support/tutorials" },
    ],
  },
];

export const contactInfo = {
  phone: "+44 (0113) 294 66 99",
  email: "info@ccsleeds.co.uk",
  address: {
    company: "C.C.S. (Leeds) Ltd.",
    line1: "Unit A, Seacroft Trade Park",
    line2: "Coal Road, Leeds, LS14 2AQ",
  },
};
