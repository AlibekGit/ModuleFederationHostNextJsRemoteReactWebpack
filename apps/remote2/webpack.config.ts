import { composePlugins, withNx } from '@nx/webpack';
import { withReact } from '@nx/react';
import type { Configuration as DevServerConfiguration } from 'webpack-dev-server';
import { container } from 'webpack';

const { ModuleFederationPlugin } = container;

export default composePlugins(withNx(), withReact(), (config) => {
  // CORS headers for dev server — needed so cross-origin host can load remoteEntry
  (config as typeof config & { devServer: DevServerConfiguration }).devServer = {
    ...(config as typeof config & { devServer?: DevServerConfiguration }).devServer,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': '*',
    },
  };

  // Explicit publicPath so remote chunks are resolved correctly from the host
  config.output = {
    ...config.output,
    publicPath: 'http://localhost:3002/',
  };

  config.plugins = [
    ...(config.plugins ?? []),
    new ModuleFederationPlugin({
      name: 'remote2',
      filename: 'remoteEntry.js',
      exposes: {
        './Widget': './src/components/Widget.tsx',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: false,
          eager: false,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: false,
          eager: false,
        },
      },
    }),
  ];

  return config;
});
