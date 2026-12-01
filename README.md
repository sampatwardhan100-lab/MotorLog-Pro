# MotorLog-Pro
MotorLog Pro v4.9 is a lightweight, offline-first vehicle telemetry and expense tracker designed for 2-wheelers and 4-wheelers. Architected by Sameer Sanjay Patwardhan, it combines natural language and voice logging, dual-trigger maintenance tracking (distance and time), real-world fuel economy calibration against OEM benchmarks, and emergency roadside (ICE) access into a single, responsive app with cloud sync and full offline data portability.

## What's new in v5.2

- **Bill & invoice attachments**: add photos or PDFs (up to 6, 10 MB each) to services, bills and any entry. Photos are shrunk automatically. They sync to your devices and to people you share the vehicle with.
- **Service extras and invoice total**: Parts, Labour, Extras / misc and Invoice total. Type the total and the difference goes to Extras; a lower total shows as a discount.
- **Calculations in Settings**: choose what Cost per km counts (fuel, fuel + service, all costs) and whether it divides by km since your first entry or the whole odometer. Mileage can be set manually per vehicle.
- Needs the updated `firestore.rules` (entries and files).

## What's new in v5.1.2

- **No more duplicate vehicles.** A device with an old local copy no longer re-uploads it as new vehicles. If duplicates already exist, a card on Home and Garage offers **Merge duplicates**; no entries are lost.
- **Drag to reorder** vehicles on Home and in Garage: long-press and drag on touch, or click and drag with a mouse. The order syncs across devices.
- **Vehicle menu**: long-press and release, right-click, or two-finger tap a vehicle for Show on Home, Open, Move left/right, Edit, Refresh, Add vehicle and Delete.
- Deleting from the menu keeps you on the screen you were on.

## What's new in v5.1.1
- Press and hold a vehicle at the top of Home (or right-click on a Mac) to move it left or right, edit it or open its page; the order syncs across devices
- Fixed: menus opened by press-and-hold no longer close when you lift your finger
- Fixed: switching between some sheets no longer needs an extra Back press

## What's new in v5.1 — share vehicles
- Share a vehicle with family or friends: View only, Can log, or Full access
- For a day, week, month, year, a chosen date, or until you turn it off; change or remove access any time
- Everything either person logs shows up for both, marked with who added it
- Each vehicle is now its own cloud record; your garage moves across the first time you sign in, and the old copy is kept as a backup
- Requires the rules in [`firestore.rules`](firestore.rules). v5.0 stays available at `v5/`

## What's new in v5.0 — rebuilt on Mobile Core
- New Home, History, Garage and Profile screens with a bottom bar (side rail on iPad and Mac)
- One-tap "Log fuel" button and a bigger Quick log that understands plain words
- Forms in bottom sheets; Back and swipe-down close them, and unsaved changes are protected
- Gestures: swipe entries left to delete or right to log again, press and hold for more, swipe the overview to switch vehicles, pull down to sync
- Emergency card on Home, editable maintenance items, a working service-history PDF
- Same data and sign-in as v4.9. The previous version stays available at `v4/`

## Beta: vehicle sharing (5.1 beta)
Test build at `beta/`. Share a vehicle with family or friends for a day, week, month, year, a chosen date, or until you turn it off. Everything either person logs shows up for both.
- Needs the Firestore security rules in [`firestore.rules`](firestore.rules) published in the Firebase console
- Each vehicle is now its own cloud record, with its entries inside it; the beta moves your beta garage across automatically the first time you sign in

## Beta channel
Future test builds go to `beta/` → https://sampatwardhan100-lab.github.io/MotorLog-Pro/beta/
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
