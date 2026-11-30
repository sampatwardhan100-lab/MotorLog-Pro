# MotorLog-Pro
MotorLog Pro v4.9 is a lightweight, offline-first vehicle telemetry and expense tracker designed for 2-wheelers and 4-wheelers. Architected by Sameer Sanjay Patwardhan, it combines natural language and voice logging, dual-trigger maintenance tracking (distance and time), real-world fuel economy calibration against OEM benchmarks, and emergency roadside (ICE) access into a single, responsive app with cloud sync and full offline data portability.

## Beta: MotorLog 5.0 (Mobile Core)
A full rebuild of the app on the Mobile Core design system, for testing: `beta/` → https://sampatwardhan100-lab.github.io/MotorLog-Pro/beta/
- Home, History, Garage and Profile tabs; one-tap "Log fuel" button; forms in bottom sheets
- Stores its data separately from the live app and syncs to its own cloud copy, so testing never touches live data
- "Copy data from MotorLog" in Profile brings your live garage in to test with

## What's new in v4.9 — app icon and install
- New Gauge logo, app icon and favicon (in `icons/`)
- Installs to the home screen like an app (iPhone: Share → Add to Home Screen; Android/Chrome: Install app)
- Opens offline after the first visit; your data was already stored on the device

## What's new in v4.8 — Mobile Core
- Phone-first layout from the Mobile Core design system: light and dark themes that follow your phone, system fonts, 16px inputs (no iOS zoom), nothing smaller than 12px, 48px tap targets, notch and home-bar safe areas
- Bottom navigation: Home, History, + Log, Garage, Profile
- "+ Log" opens one sheet for fuel, service, bills, trips, expiries, odometer and new vehicles
- Forms open as bottom sheets you can drag down to close; the phone's Back button and swipe-back close them
- Swipe a log left to delete it, with Undo; profile deletion asks in a sheet
- Offline banner, the right number keyboards, smoother motion (count-up stats, list stagger, sheet slide), reduced-motion respected

## What's new in v4.7
- Safer cloud sync: signing in merges this device's data with the cloud instead of replacing it, and cloud updates are saved for offline use
- Reset Garage now only clears this device; your cloud copy is kept
- Edit your phone and emergency (ICE) contact from the profile screen
- "Add Bill" is now honest manual entry with an optional photo (no fake auto-fill)
- Mileage uses the full-tank method, so partial fills no longer skew the numbers
- The currency setting now applies across the app; quick-log understands "petrol 500 at 12450"
- Confirmation before deleting logs and profiles, trip odometer check, safer text handling
