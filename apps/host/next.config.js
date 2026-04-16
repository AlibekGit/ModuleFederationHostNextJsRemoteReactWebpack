//@ts-check
'use strict';

const { composePlugins, withNx } = require('@nx/next');
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {},
  webpack(config, options) {
    const { isServer } = options;

    config.experiments = {
      ...config.experiments,
      asyncStartup: true,
    };

    config.plugins.push(
      new NextFederationPlugin({
        name: 'host',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          remote1: `remote1@http://localhost:3001/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          remote2: `remote2@http://localhost:3002/remoteEntry.js`,
        },
        // shared: {
        //   react: { singleton: true, eager: true, requiredVersion: false },
        //   'react-dom': { singleton: true, eager: true, requiredVersion: false },
        // },
        extraOptions: {
          automaticPageStitching: true,
          enableImageLoaderFix: true,
          enableUrlLoaderFix: true,
        },
      })
    );

    return config;
  },
};

const plugins = [withNx];

module.exports = composePlugins(...plugins)(nextConfig);
