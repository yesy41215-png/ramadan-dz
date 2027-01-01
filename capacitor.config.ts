import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.hammouchi.ramadan',
  appName: 'رمضان الدول العربية',
  webDir: 'dist',
  backgroundColor: '#060A18',
  server: {
    androidScheme: 'https',
    allowNavigation: ['*.mp3quran.net', 'api.aladhan.com', 'api.alquran.cloud', '*'],
  },
  android: {
    allowMixedContent: true,
  },
}

export default config
