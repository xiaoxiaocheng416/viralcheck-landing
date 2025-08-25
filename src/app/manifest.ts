import type { MetadataRoute } from 'next';

/**
 * Generates the Web App Manifest for the application
 *
 * generated file name: manifest.webmanifest
 *
 * @returns {MetadataRoute.Manifest} The manifest configuration object
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Viralcheck',
    short_name: 'Viralcheck',
    description:
      'Viralcheck helps you see what winners see. Discover viral trends and content before everyone else.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
