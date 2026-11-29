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
  },
};
