# Starlight Invitation

Create a modern, highly interactive, multi-page web app for a "Teddy Bear Picnic & Starlight Camp" themed birthday invitation using React, Tailwind CSS, Framer Motion, GSAP, and Lucide Icons.

### Design System & Theme:

- **Style**: Pastel, cozy, magical storybook aesthetic with glowing elements, glassmorphism, and floating vector SVGs.

- **Color Palette**: 

  - Twilight Lavender (#F3E8FF)

  - Starlight Yellow (#FEF9C3)

  - Peach Cozy (#FFEDD5)

  - Mint Picnic (#DCFCE7)

  - Camp Sky Blue (#E0F2FE)

- **Typography**: Fredoka/Soft Cursive for headings, Quicksand/Nunito for body text.

- **Cursor**: Custom star wand cursor with a delicate sparkle trail.

- **Audio**: Soft, ambient background lofi music toggle with mute/unmute control.

### Multi-Page Navigation Structure (10 Sections):

1. **Page 1: The Magical Envelope (Opening Screen)**

   - Interactive wax-sealed envelope on a picnic blanket under a crescent moon.

   - Wax seal features a Teddy Paw icon. Clicking it triggers a smooth GSAP flap-opening animation and transitions smoothly to Page 2.

2. **Page 2: Welcome Section (Hero Page)**

   - Focused strictly on core party details:

     - `{Birthday-Girl-Name}`

     - `{Hero-Image}` (Framed in a soft pastel glowing border)

     - `{Birthday-Date}`

     - `{Birthday-Time}`

     - `{Venue-Address}`

   - Soft floating particle effects in the background.

3. **Page 3: The Starlight Countdown Camp (Dedicated Countdown Section)**

   - A dedicated camp clearing scene under a starry night sky.

   - Live real-time Countdown Clock (Days, Hours, Minutes, Seconds) displayed inside glowing paper lanterns.

   - Animated sleeping teddy bear sitting on a crescent moon with a gentle vertical bounce effect (Framer Motion).

4. **Page 4: The Birthday Journey (Storybook Timeline)**

   - Interactive 3D Card Stack timeline (Year 1, Year 2, Year 3).

   - Styled as wooden polaroid frames with page-curl entrance animations and 3D hover/tilt effects.

5. **Page 5: Camp Schedule & Activities**

   - Interactive campsite schedule layout.

   - Clickable picnic baskets representing activities (Fairy Tea, Bubble Show, Cake Cutting, Campfire Songs). Clicking a basket reveals event details with a playful mini-confetti burst.

6. **Page 6: The Starlight Photo Gallery**

   - Fairy lights strung across tree trunks holding a grid of polaroid photos.

   - GSAP swinging string animation when hovering/tapping photos.

   - Lightbox modal popup on photo click.

7. **Page 7: Camp RSVP Ranger Pass (Interactive Form)**

   - Form styled like an official "Camp Ranger Ticket/Badge".

   - Includes attendance buttons, guest count, song request input, and a campfire submit button.

   - Triggers a confetti burst and displays a stamped "Ranger Approved" badge on submission.

8. **Page 8: Wishing Wall & Sky Lanterns**

   - Public blessing feed with an input field to submit wishes.

   - Submitted wishes convert into animated pastel sky lanterns that float upward into the night sky.

9. **Page 9: Meet the Camp Hosts & Map**

   - Family profile cards for Papa Bear & Mama Bear with 3D perspective tilt.

   - Treasure-map styled venue directions with an animated teddy bear holding a bouncing location pin and a magnetic "Get Directions" button.

10. **Page 10: Starlight Finale & Thank You**

    - Peaceful night canvas with continuous shooting star animations.

    - Waving teddy bear vectors and an interactive "Send a Hug" button that bursts into floating heart sparkles on click.

### Technical & State Requirements:

- Use a single centralized JSON object/state file for all dynamic variables (`birthdayGirlName`, `date`, `time`, `venue`, `photos`, etc.) so details can be easily updated.

- Fully responsive across mobile, tablet, and desktop screens.


Please build the "Teddy Bear Picnic & Starlight Camp" app with a clean Data Abstraction Layer so we can easily swap local mock data with a real backend later.

### Data Architecture Requirements:

1. **Mock Data File (`/src/data/partyData.ts`)**:

   - Create a central mock data file containing all party configuration:

     - `birthdayGirl`: { name: "Aria", age: 3, heroImage: "/assets/aria.jpg" }

     - `eventDetails`: { date: "October 15, 2026", time: "4:00 PM - 7:00 PM", venue: "Starlight Glade, Central Park", mapCoordinates: { lat: ..., lng: ... } }

     - `timeline`: Array of 3D milestone cards (Year 1, Year 2, Year 3)

     - `schedule`: Array of activities (Fairy Tea, Bubble Show, Cake Cutting, Campfire Songs)

     - `gallery`: Array of photo objects

     - `hosts`: Array of host profiles (Papa & Mama Bear)

     - `wishes`: Array of guest wish messages

2. **API Service / Custom Hook (`/src/services/usePartyData.ts`)**:

   - Create a React Hook / Service Layer `usePartyData()` that currently reads from `partyData.ts`.

   - Add placeholder functions for backend integration (e.g., `submitRSVP(data)`, `addWish(message)`).

   - Ensure components ONLY fetch data through this hook/service so that switching to an actual backend API or Supabase in the future requires modifying ONLY this service file, without touching any page UI components.

3. **Fallback & Loading States**:

   - Add graceful loading skeletons and fallback UI state handling inside `usePartyData()` to ensure smooth transitions when backend API calls are connected later.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c5f96cdc-ffbb-4a59-9d64-7f31cdb0a02c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
