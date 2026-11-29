module.exports = {
  transpilePackages: ["geist"],
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/notes",
        permanent: true,
      },
      {
        source: "/bookshelf",
        destination: "/reading",
        permanent: true,
      },
    ];
  },
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
        port: "",
        pathname: "/b/isbn/**",
      },
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
        port: "",
        pathname: "/b/id/**",
      },
      {
        protocol: "https",
        hostname: "archive.org",
        port: "",
        pathname: "/download/**",
      },
    ],
  },
};
