# PantryShare

PantryShare helps neighbors use groceries they already have and share extra ingredients or cooked meals. My Kitchen tracks food and use-by estimates. The leftovers dashboard lets people post food and save picks on their device.

## First visit

The opening uses a clearly marked example kitchen. Tap **See what I can cook** to make a skillet frittata with eggs and oil. **Include spinach** shows how the recipe changes after an optional neighbor pickup. **Add my first ingredient** opens the regular Add food form. **Skip** goes directly to My Kitchen. The example runs offline with a bundled image and a prepared recipe. Selecting spinach only changes the example.

Finishing or skipping saves the first-visit preference on the device. My Kitchen has a **Replay the dinner example** link at the bottom. The presentation can also start at `/welcome`. The separate recipe generator screen on this branch is a teammate integration point.

## Why the first visit starts with dinner

Our initial audience is students who cook for themselves near campus. Our hypothesis is that someone deciding what to eat tonight gets value from seeing a meal they can already make, even on an evening when nobody shares food. A U.S. young-adult survey found that 53% reported using containers to save extra food and 19% reported giving it away. A separate campus sharing trial documented trust and physical access as barriers. These are published observations from other populations. [U.S. young-adult study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12538431/) · [Campus sharing study](https://pure.coventry.ac.uk/ws/files/11039388/Consumer_food_waste_behaviour_in_universities.pdf)

We applied Google’s APM approach of identifying a user need and weighing trade-offs. A listings-first opening would depend on someone nearby having the right food. A pantry setup form would require work before showing a benefit. The example gives the cook a meal in one tap and gives the neighbor’s ingredient an explicit pickup condition, a distinction also visible in Olio’s listing process. [Google APM guidance](https://www.google.com/about/careers/applications/stories/apm-application-process/) · [Olio pickup and listing flow](https://help.olioapp.com/en/articles/12158761-how-do-i-add-edit-and-remove-my-listings)

**Usability test to run:** Give a first-time student 30 seconds to identify a meal they can make now, explain what would require pickup, and find how to add their own food without prompting. Record where they hesitate. This is a proposed test with students.

## Run locally

This is an Expo / React Native app using Expo Router and TypeScript. With Node.js installed:

```bash
npm install
npm start
```

Open the Expo Go QR code on a phone, or press `w` for the browser. You can also run `npm run ios`, `npm run android`, or `npm run web`. Run `npm run typecheck` for a TypeScript check.

## Demo path

From My Kitchen, open **Leftovers** in the header → tap the add button → enter a name, amount, future expiration date (`YYYY-MM-DD`), and pickup area → optionally choose a photo and add notes → tap **Post to leftovers** → see the new item at the top of the dashboard. Tap **Pick for pickup** on any available listing → open **My picks** to review it → tap the picked button again to remove it.

Three sample listings give the dashboard something to show immediately. They are labeled internally as sample data and remain available after a restart. New posts and My picks are saved on the device using AsyncStorage. Photos selected from the library are compressed and saved with the listing as a data URI, so large photos may hit device storage limits; the form reports a save error if that happens. This is a local prototype: listings and picks are **not** synced between users or uploaded to a server. Picking an item does not reserve it for others, and pickup arrangements are not implemented.

## Connections to SI 669 class work

- **`../669-Image-and-Camera-Tour`** informed the system photo-picker flow and handling a canceled selection. This prototype uses photo library selection, without adding a camera screen.
- **`../Week-10-Starter`** informed the Expo Router screen structure and AsyncStorage-backed saved state.
- **`../Week-6-starter`** informed the approach of keeping screen routes small and separating shared state from UI.

The files above are neighboring assignments in the `si669` directory. This project is its own app; it does not import their code at runtime.
