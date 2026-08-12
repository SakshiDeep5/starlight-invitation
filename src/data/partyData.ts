import heroAria from "@/assets/hero-aria.jpg";
import year1 from "@/assets/year1.jpg";
import year2 from "@/assets/year2.jpg";
import year3 from "@/assets/year3.jpg";
import year4 from "@/assets/year4.jpg";
import year5 from "@/assets/year5.jpg";

export type Milestone = {
  id: string;
  year: string;
  title: string;
  caption: string;
  image: string;
};

export type Activity = {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: "tea" | "bubbles" | "cake" | "campfire";
};

export type Photo = {
  id: string;
  src: string;
  caption: string;
};

export type Host = {
  id: string;
  name: string;
  role: string;
  message: string;
  emoji: string;
};

export type Wish = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

export type PartyData = {
  birthdayGirl: { name: string; age: number; heroImage: string; tagline: string };
  eventDetails: {
    date: string;
    time: string;
    venue: string;
    isoDate: string;
    mapCoordinates: { lat: number; lng: number };
  };
  timeline: Milestone[];
  schedule: Activity[];
  gallery: Photo[];
  hosts: Host[];
  wishes: Wish[];
};

export const partyData: PartyData = {
  birthdayGirl: {
    name: "Aria",
    age: 3,
    heroImage: heroAria,
    tagline: "is turning three under the stars",
  },
  eventDetails: {
    date: "October 15, 2026",
    time: "4:00 PM - 7:00 PM",
    venue: "Starlight Glade, Central Park",
    isoDate: "2026-10-15T16:00:00",
    mapCoordinates: { lat: 40.7829, lng: -73.9654 },
  },
  timeline: [
    {
      id: "year-1",
      year: "Year One",
      title: "Tiny Paws",
      caption: "First giggles, first cuddles, one wobbly candle.",
      image: year1,
    },
    {
      id: "year-2",
      year: "Year Two",
      title: "Bubble Chaser",
      caption: "Meadow runs, bubble hunts and a very loyal bear.",
      image: year2,
    },
    {
      id: "year-3",
      year: "Year Three",
      title: "Little Ranger",
      caption: "Now she pitches tents and counts every star.",
      image: year3,
    },
    {
      id: "year-4",
      year: "Year Four",
      title: "Forest Explorer",
      caption: "Compass in hand, she maps every mossy trail in the woods.",
      image: year4,
    },
    {
      id: "year-5",
      year: "Year Five",
      title: "Starlight Queen",
      caption: "Crowned in stars, she rules the glade with kindness and giggles.",
      image: year5,
    },
  ],
  schedule: [
    {
      id: "fairy-tea",
      time: "4:00 PM",
      title: "Fairy Tea Party",
      description: "Honey biscuits, berry tea and tiny teacups on the picnic blanket.",
      icon: "tea",
    },
    {
      id: "bubble-show",
      time: "4:45 PM",
      title: "Giant Bubble Show",
      description: "Rainbow bubbles as big as bear hugs, floating over the glade.",
      icon: "bubbles",
    },
    {
      id: "cake-cutting",
      time: "5:45 PM",
      title: "Cake Cutting",
      description: "A three-tier honeycomb cake with a marshmallow campfire on top.",
      icon: "cake",
    },
    {
      id: "campfire-songs",
      time: "6:30 PM",
      title: "Campfire Songs",
      description: "Lanterns lit, blankets out, and lullabies under the first stars.",
      icon: "campfire",
    },
  ],
  gallery: [
    { id: "p1", src: heroAria, caption: "Cuddles at camp" },
    { id: "p2", src: year3, caption: "Tent raising" },
    { id: "p3", src: year2, caption: "Bubble hunting" },
    { id: "p4", src: year1, caption: "First candle" },
    { id: "p5", src: heroAria, caption: "Lantern glow" },
    { id: "p6", src: year2, caption: "Meadow days" },
  ],
  hosts: [
    {
      id: "papa",
      name: "Papa Bear",
      role: "Chief Campfire Officer",
      message: "I build the tents, toast the marshmallows and tell the tallest stories.",
      emoji: "🧸",
    },
    {
      id: "mama",
      name: "Mama Bear",
      role: "Keeper of the Honey Jars",
      message: "Snacks, songs and sparkle — I make sure the glade twinkles just right.",
      emoji: "🐻",
    },
  ],
  wishes: [
    {
      id: "w1",
      name: "Grandma Rose",
      message: "May your camp be full of stars and your bear always by your side.",
      createdAt: "2026-08-01",
    },
    {
      id: "w2",
      name: "Uncle Sam",
      message: "Happy third trip around the sun, little ranger!",
      createdAt: "2026-08-03",
    },
    {
      id: "w3",
      name: "Mia & Leo",
      message: "We are bringing bubbles and the biggest hugs. See you at the glade!",
      createdAt: "2026-08-05",
    },
  ],
};
