# Barangay App

A mobile app for barangay announcements, events, community reports, and concerns. Built with Expo, React Native, and Expo Router.

## Requirements

- Node.js LTS and npm
- Expo Go on an Android or iOS device
- A Supabase project for features that use Supabase

## Install

Clone the repository and install its dependencies:

```bash
git clone https://github.com/yknrcano/brgyApp.git
cd brgyApp
npm ci
```

## Configure Supabase

Copy the example environment file to `.env`:

```powershell
Copy-Item .env.example .env
```

Then edit `.env` and set your Supabase project URL and publishable/anon key:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Expo includes variables prefixed with `EXPO_PUBLIC_` in the app bundle. Use only a publishable/anon key with appropriate Supabase Row Level Security policies. Never use or expose a Supabase service-role key in the mobile app.

## Run the app

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code with Expo Go. If your device cannot connect over the local network, start Expo in tunnel mode:

```bash
npx expo start --tunnel
```

You can also run `npm run android` with an Android emulator configured. Running `npm run ios` locally requires macOS and Xcode.

## Checks

Run the linter and TypeScript check:

```bash
npm run lint
npx tsc --noEmit
```

## Environment files

Real environment files such as `.env` are ignored by Git. Keep credentials private; `.env.example` contains placeholders only and is safe to commit.
