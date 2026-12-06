module.exports = {
  transpilePackages: ["geist"],
  experimental: {
    scrollRestoration: true,
  },
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/",
        permanent: false,
      },
      {
        source: "/notes",
        destination: "/",
        permanent: false,
      },
      {
        source: "/notes/:path*",
        destination: "/",
        permanent: false,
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
  },
};
