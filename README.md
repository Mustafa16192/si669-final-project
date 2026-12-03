# PantryShare

PantryShare helps neighbors use groceries they already have and share extra ingredients or cooked meals. My Kitchen tracks food and use-by estimates. The leftovers dashboard lets people post food and save picks on their device.

## First visit

A three-step walkthrough follows three tomatoes from a neighbor’s kitchen to a pasta dinner and an extra portion to share. Each example is labeled and includes a bundled photo. Use **Next** and **Back** to move through the example. **Explore nearby food** or **Skip** opens the listings with **Share food** in reach. Completing the walkthrough never posts, requests, or saves an example item.

Returning users go straight to Nearby food. Both Nearby food and My Kitchen offer **Replay walkthrough** at the bottom. The presentation can also start at `/welcome`. The recipe in the walkthrough is a prepared example. The separate recipe generator screen on this branch is a teammate integration point.

## Why the walkthrough follows one meal

Our initial audience is students cooking for themselves near campus. A campus sharing trial identified trust and pickup access as barriers. A U.S. young-adult survey also documented people saving excess food at home and giving it away. These findings motivated showing quantity, pickup area, and timing first, then showing how the recipient could use and share the food. [Campus sharing study](https://pure.coventry.ac.uk/ws/files/11039388/Consumer_food_waste_behaviour_in_universities.pdf) · [U.S. young-adult study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12538431/)

Following Google’s APM guidance on user needs and trade-offs, the walkthrough prioritizes understanding both sides of one exchange. It can be skipped by anyone ready to browse or post. A proposed usability check is to ask a first-time student to explain what they can find, cook, and share, then find where to post extra food without prompting. [Google APM guidance](https://www.google.com/about/careers/applications/stories/apm-application-process/)

## Run locally

This is an Expo / React Native app using Expo Router and TypeScript. With Node.js installed:

```bash
npm install
npm start
```

Open the Expo Go QR code on a phone, or press `w` for the browser. You can also run `npm run ios`, `npm run android`, or `npm run web`. Run `npm run typecheck` for a TypeScript check.

## Demo path

From **Nearby food**, tap **Share food** → enter a name, amount, future expiration date (`YYYY-MM-DD`), and pickup area → optionally choose a photo and add notes → tap **Post to leftovers** → see the new item at the top of the dashboard. Tap **Pick for pickup** on any available listing → open **My picks** to review it → tap the picked button again to remove it.

Three sample listings give the dashboard something to show immediately. They are labeled internally as sample data and remain available after a restart. New posts and My picks are saved on the device using AsyncStorage. Photos selected from the library are compressed and saved with the listing as a data URI, so large photos may hit device storage limits; the form reports a save error if that happens. This is a local prototype: listings and picks are **not** synced between users or uploaded to a server. Picking an item does not reserve it for others, and pickup arrangements are not implemented.

## Connections to SI 669 class work

- **`../669-Image-and-Camera-Tour`** informed the system photo-picker flow and handling a canceled selection. This prototype uses photo library selection, without adding a camera screen.
- **`../Week-10-Starter`** informed the Expo Router screen structure and AsyncStorage-backed saved state.
- **`../Week-6-starter`** informed the approach of keeping screen routes small and separating shared state from UI.

The files above are neighboring assignments in the `si669` directory. This project is its own app; it does not import their code at runtime.
