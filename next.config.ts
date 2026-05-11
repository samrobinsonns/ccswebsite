import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/broadband/home-broadband", destination: "/broadband/home", permanent: true },
      { source: "/broadband/business-broadband", destination: "/broadband/business", permanent: true },
      { source: "/broadband/fttc-business", destination: "/broadband/business#fttc", permanent: true },
      { source: "/broadband/llu-broadband", destination: "/broadband/business#llu", permanent: true },
      { source: "/broadband/business-wifi", destination: "/broadband/wifi", permanent: true },
      { source: "/voip/hosted-voip", destination: "/voip/hosted", permanent: true },
      { source: "/voip/sip-trunks", destination: "/voip/hosted#sip-trunks", permanent: true },
      { source: "/voip/products", destination: "/voip/hardware", permanent: true },
      { source: "/voip/tariffs", destination: "/voip/hardware#tariffs", permanent: true },
      { source: "/voip/emergency-services", destination: "/voip/hardware#emergency", permanent: true },
    ];
  },
};

export default nextConfig;
