import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.viatv.lite',
  appName: 'VíaTV Lite',
  webDir: 'dist',
  backgroundColor: '#0B0F17',
  android: {
    allowMixedContent: true,
    backgroundColor: '#0B0F17',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
