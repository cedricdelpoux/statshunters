require("dotenv").config()

module.exports = {
  plugins: [
    {
      resolve: require.resolve(`../..`),
      options: {
        api_key: process.env.STATSHUNTERS_KEY,
        debug: true,
      },
    },
  ],
}
