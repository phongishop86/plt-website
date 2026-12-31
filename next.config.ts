import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PLT Logic (game giải đố) nằm trong public/game – mở /game sẽ chuyển tới trang game
  async redirects() {
    return [
      { source: "/game", destination: "/game/index.html", permanent: false },
      { source: "/game/bimo", destination: "/game/bimo/index.html", permanent: false },
      { source: "/game/dua", destination: "/game/dua/index.html", permanent: false },
    ];
  },
};

export default nextConfig;
