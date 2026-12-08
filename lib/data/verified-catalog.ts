import type {
  Destination,
  Experience,
  Faq,
  KnowledgeDocument,
  Package,
} from "@/types/database";
import type { MediaItem } from "@/types/api";

const TIMESTAMP = "2026-11-01T00:00:00.000Z";

export const VERIFIED_BRAND = {
  name: "Greedy Adventures",
  tagline: "Find your kind of adventure",
  subtitle: "Skydive around the world",
  logoUrl: "https://v2studio.greedyadventures.com/brand/greedy-adventures.png",
  heroImageUrl:
    "https://images.unsplash.com/photo-1659901992446-832c80b26354?auto=format&fit=crop&w=2800&q=80",
  heroImageAlt:
    "A camera flyer and a tandem pair in freefall high above the horizon",
  finaleImageUrl:
    "https://images.unsplash.com/photo-1659221876406-31a3746f41b9?auto=format&fit=crop&w=2400&q=80",
  officialUrl: "https://greedyadventures.com",
};

export const VERIFIED_DESTINATIONS: Destination[] = [
  {
    id: "d0000000-0000-4000-8000-000000000001",
    slug: "pattaya",
    name: "Pattaya",
    country: "Thailand",
    country_code: "th",
    tagline: "Beaches, islands and open sky on the Gulf of Thailand",
    description:
      "Beyond the jump: islands a short boat ride out, a warm sea all year and jungle a few minutes inland.",
    altitude_summary: "13,000 ft",
    starting_price_label: "฿9,500",
    image_url: "https://images.unsplash.com/photo-1644902617098-45abe72a7445",
    is_active: true,
    created_at: TIMESTAMP,
  },
  {
    id: "d0000000-0000-4000-8000-000000000002",
    slug: "nepal",
    name: "Nepal",
    country: "Nepal",
    country_code: "np",
    tagline: "The Himalaya, wild rivers and the world's highest trails",
    description:
      "Beyond the jump: eight of the world's ten highest mountains, rivers made for rafting and lakes to fly over.",
    altitude_summary: "10,000 ft",
    starting_price_label: "US$400",
    image_url: "https://images.unsplash.com/photo-1582466520428-6241f6cae6a9",
    is_active: true,
    created_at: TIMESTAMP,
  },
  {
    id: "d0000000-0000-4000-8000-000000000003",
    slug: "mount-abu",
    name: "Mount Abu",
    country: "India",
    country_code: "in",
    tagline: "Granite cliffs, forest trails and cool air above the desert",
    description:
      "Beyond the jump: Rajasthan's only hill station, with granite cliffs to climb, forest trails to walk and a lake in the middle of town.",
    altitude_summary: "10,000 ft",
    starting_price_label: "₹29,999",
    image_url: "https://images.unsplash.com/photo-1630825828191-6f14ad0b84b8",
    is_active: true,
    created_at: TIMESTAMP,
  },
  {
    id: "d0000000-0000-4000-8000-000000000004",
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    country_code: "ae",
    tagline: "Desert dunes, warm sea and a skyline like nowhere else",
    description:
      "Beyond the jump: red dunes half an hour from the city, warm water all year and mountains an hour inland.",
    altitude_summary: "13,000 ft",
    starting_price_label: "AED 2,199",
    image_url: "https://images.unsplash.com/photo-1640968272493-8bc83db2cf41",
    is_active: true,
    created_at: TIMESTAMP,
  },
  {
    id: "d0000000-0000-4000-8000-000000000005",
    slug: "indonesia",
    name: "Indonesia",
    country: "Indonesia",
    country_code: "id",
    tagline: "Volcanoes, coral reefs and more than 17,000 islands",
    description:
      "Beyond the jump: sunrise over smoking volcanoes, manta rays off Bali and dragons on the islands of Komodo. No skydiving experiences are currently listed for Indonesia.",
    altitude_summary: null,
    starting_price_label: null,
    image_url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    is_active: false,
    created_at: TIMESTAMP,
  },
  {
    id: "d0000000-0000-4000-8000-000000000006",
    slug: "russia",
    name: "Russia",
    country: "Russia",
    country_code: "ru",
    tagline: "Frozen lakes, volcanoes and the northern lights",
    description:
      "Beyond the jump: the world's deepest lake frozen clear, volcanoes in the far east and the northern lights over the Arctic coast. No skydiving experiences are currently listed for Russia.",
    altitude_summary: null,
    starting_price_label: null,
    image_url: "https://images.unsplash.com/photo-1520106212299-d99c443e4568",
    is_active: false,
    created_at: TIMESTAMP,
  },
];

export const VERIFIED_EXPERIENCES: Experience[] = [
  {
    id: "e0000000-0000-4000-8000-000000000001",
    slug: "palm-tandem-skydive-dubai",
    destination_id: "d0000000-0000-4000-8000-000000000004",
    title: "Palm Tandem Skydive",
    description:
      "See Palm Jumeirah from freefall on a tandem skydive with an instructor. The Photos & Video package brings together the jump, photographs and an edited film of the experience.",
    highlights: [
      "The Palm shrinks below you",
      "One step, then nothing",
      "The rush of freefall",
      "Arms wide over the Palm",
      "Floating down to the skyline",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Gear up",
        description:
          "Store phones and cameras in the lockers, then get fitted with a harness and checked by your instructor.",
      },
      {
        step: "Step 2",
        title: "Fly up",
        description:
          "Board with your instructor, fasten your belt and sit beside them as the plane climbs over the Palm.",
      },
      {
        step: "Step 3",
        title: "Jump",
        description:
          'In the door, hold your harness and keep your head back. On "ready, set, go" you leave the plane together.',
      },
      {
        step: "Step 4",
        title: "Freefall",
        description:
          "Arch with hips forward and head up, then arms out after the tap on the shoulder. Smile for the camera flyer.",
      },
      {
        step: "Step 5",
        title: "Land",
        description:
          "The parachute opens at about 5,500 ft. Lift your legs for landing and keep them up until you stop.",
      },
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
    video_url: null,
    poster_url: null,
    created_at: TIMESTAMP,
  },
  {
    id: "e0000000-0000-4000-8000-000000000002",
    slug: "sea-view-tandem-skydive-pattaya",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    title: "Sea View Tandem Skydive – Pattaya",
    description:
      "Turn your day in Pattaya into an adventure you'll be talking about long after you land. From approximately 13,000 ft, experience around 60 seconds of exhilarating freefall with sweeping views of the coastline and the Gulf of Thailand.",
    highlights: [
      "Watch the Gulf of Thailand turn turquoise beneath you",
      "That first step out into open sky",
      "Sixty seconds of pure, grinning freedom",
      "Feet on the grass, heart still up there",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Arrival and check-in",
        description:
          "Arrive at the dropzone, meet the team and complete check-in. Bring your photo ID for registration.",
      },
      {
        step: "Step 2",
        title: "Safety briefing and gear fitting",
        description:
          "Meet your tandem instructor for the safety briefing and harness fitting before boarding.",
      },
      {
        step: "Step 3",
        title: "Pre-jump interview",
        description:
          "Capture the excitement before your jump with a short on-camera interview at the dropzone.",
      },
      {
        step: "Step 4",
        title: "Boarding and the climb",
        description:
          "Board the aircraft with your instructor and climb to jump altitude above the Pattaya / Rayong coastline.",
      },
      {
        step: "Step 5",
        title: "Exit and freefall",
        description:
          "Exit the aircraft attached to your tandem instructor and experience freefall with views over the Gulf of Thailand.",
      },
      {
        step: "Step 6",
        title: "Canopy flight and landing",
        description:
          "After the parachute opens, enjoy the canopy flight with your instructor and return to the dropzone for landing.",
      },
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    video_url: "https://greedyadventures.com/media/reels/thailand_tandem2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_tandem2.jpg",
    created_at: TIMESTAMP,
  },
  {
    id: "e0000000-0000-4000-8000-000000000003",
    slug: "mount-abu-tandem-skydiving",
    destination_id: "d0000000-0000-4000-8000-000000000003",
    title: "Tandem Skydive — Mount Abu, Rajasthan",
    description:
      "Experience a tandem skydive above the Aravalli landscape at Abu Road, near Mount Abu. Choose instructor handcam video or a separate outside cameraman, with the briefing, equipment and tandem jump included.",
    highlights: [
      "And just like that, you're airborne",
      "Falling above the clouds",
      "Chasing the sunset",
      "Pure, wide-open freedom",
      "The valley beneath your feet",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Arrival and check-in",
        description:
          "Check in at the dropzone with your government ID or passport, booking confirmation and completed waivers.",
      },
      {
        step: "Step 2",
        title: "Safety briefing and equipment",
        description:
          "Meet your tandem instructor for the safety briefing, then have your harness and equipment fitted and checked.",
      },
      {
        step: "Step 3",
        title: "Flight to altitude",
        description:
          "Board the GippsAero GA8 Airvan with your instructor for the climb to jump altitude.",
      },
      {
        step: "Step 4",
        title: "Freefall and parachute descent",
        description:
          "Exit attached to your tandem instructor, experience the freefall, then descend under the parachute.",
      },
      {
        step: "Step 5",
        title: "Canopy flight and landing",
        description:
          "Fly under the parachute with your instructor and land back at the Mount Abu dropzone.",
      },
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
    video_url: "https://greedyadventures.com/media/reels/india_tandem2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/india_tandem2.jpg",
    created_at: TIMESTAMP,
  },
  {
    id: "e0000000-0000-4000-8000-000000000004",
    slug: "tandem-skydive-pokhara-nepal",
    destination_id: "d0000000-0000-4000-8000-000000000002",
    title: "Tandem Skydive — Pokhara, Nepal",
    description:
      "Skydive above Pokhara with views of Phewa Lake and the Annapurna range. Choose a tandem filming package, with an instructor, equipment and return transfers within Pokhara included in the published vendor offer.",
    highlights: [
      "The world drops away",
      "Fifty seconds of pure rush",
      "Eye to eye with the Himalayas",
      "A grin you can't wipe off",
      "Then, sudden silence",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Pickup and check in",
        description:
          "A van collects you from your Pokhara hotel and drives you to the Pame dropzone. Paperwork, the waiver and a weigh-in, then meet your instructors.",
      },
      {
        step: "Step 2",
        title: "Briefing and harness",
        description:
          "About twenty minutes on body position, the exit and the landing. Your instructor then fits your harness.",
      },
      {
        step: "Step 3",
        title: "Board and climb",
        description:
          "Board with your instructor and climb over Phewa Lake, with the Annapurna range filling the window.",
      },
      {
        step: "Step 4",
        title: "Exit and freefall",
        description:
          "The door opens at 13,000 ft. About fifty seconds of freefall, with the Himalayas in front of you.",
      },
      {
        step: "Step 5",
        title: "Canopy and landing",
        description:
          "About six minutes under the parachute, then a landing at the dropzone. Your footage and certificate are handed over before the drive back.",
      },
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
    video_url: null,
    poster_url: null,
    created_at: TIMESTAMP,
  },
  {
    id: "e0000000-0000-4000-8000-000000000005",
    slug: "aff-course-pattaya",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    title: "AFF Course",
    description:
      "Start your student skydiving journey with the Accelerated Freefall course in Pattaya, Thailand. Begin with ground training, then progress through AFF levels 1–7 with instructor-led jumps, briefings and feedback.",
    highlights: [
      "It all starts on the ground",
      "Walking out to the plane",
      "Instructor-assisted jumps",
      "Flying your own body over the sea",
      "Flying your own canopy",
      "Every jump, debriefed on video",
    ],
    itinerary: [
      {
        step: "Stage 1",
        title: "Ground Training",
        description:
          "Prepare for your first AFF jump with on-site ground school and practical instruction (body position, emergency procedures, parachute control, aircraft exits, radio guidance).",
      },
      {
        step: "Stage 2",
        title: "AFF Training Jumps",
        description:
          "Work through AFF levels 1–7 with instructor briefings, training jumps and feedback. Progression depends on meeting the required standard at each level.",
      },
      {
        step: "Stage 3",
        title: "AFF Completion & Next Steps",
        description:
          "Review your progression with your instructors and confirm which student jumps you are cleared to make next. AFF completion is not an A License.",
      },
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
    video_url: "https://greedyadventures.com/media/reels/thailand_student_1.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_student_1.jpg",
    created_at: TIMESTAMP,
  },
  {
    id: "e0000000-0000-4000-8000-000000000006",
    slug: "a-license-course-pattaya",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    title: "A License Course",
    description:
      "Train toward your first skydiving license in Pattaya, Thailand. Start with ground training and instructor-led freefall training jumps, then work toward the required 25 jumps, canopy control, packing knowledge, exams and instructor sign-offs.",
    highlights: [
      "It all starts on the ground",
      "Checked, double-checked, ready",
      "Walking out to the plane",
      "Instructor-assisted jumps",
      "Nobody holding on. Just you.",
      "Flying your own canopy",
      "The parachute you packed yourself",
      "Theory and the written exam",
    ],
    itinerary: [
      {
        step: "Stage 1",
        title: "Ground Training",
        description:
          "Basics before the first student jump: body position, emergency procedures, parachute control, aircraft exits, radio guidance.",
      },
      {
        step: "Stage 2",
        title: "Training Jumps",
        description:
          "First real freefall training jumps with instructors, stable body flight, altitude awareness, canopy practice and gradual independence.",
      },
      {
        step: "Stage 3",
        title: "Finish 25 Jumps",
        description:
          "Minimum USPA A-license jump requirement: solo jumps, coach jumps, packing knowledge, canopy control, exams and sign-offs.",
      },
      {
        step: "Stage 4",
        title: "Licensed Skydiver",
        description:
          "After completing the required skills, exams and instructor sign-offs, continue your progression as a licensed skydiver.",
      },
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/f69dea6e-c0f4-4201-b63f-7c5e9cd6809d",
    video_url: "https://greedyadventures.com/media/reels/thailand_student_2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_student_2.jpg",
    created_at: TIMESTAMP,
  },
];

export const VERIFIED_PACKAGES: Package[] = [
  {
    id: "a0000000-0000-4000-8000-000000000001",
    slug: "palm-tandem-skydive-photos-video",
    destination_id: "d0000000-0000-4000-8000-000000000004",
    experience_id: "e0000000-0000-4000-8000-000000000001",
    name: "Palm Tandem Skydive",
    tier_name: "Photos & Video",
    category: "tandem",
    description:
      "Tandem jump over Palm Jumeirah at Palm Dropzone, Dubai, with photographs and a 3-minute edited video.",
    price: 2749,
    currency: "AED",
    currency_symbol: "AED ",
    altitude: "13,000 ft",
    duration: "4 hours",
    inclusions: [
      "Tandem instructor and equipment",
      "Skydive photographs",
      "3-minute edited video",
      "Insurance",
    ],
    exclusions: [],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000002",
    slug: "sea-view-tandem-pattaya-eco",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    experience_id: "e0000000-0000-4000-8000-000000000002",
    name: "Sea View Tandem Skydive – Pattaya",
    tier_name: "ECO",
    category: "tandem",
    description:
      "The standard tandem skydive with an instructor over the Gulf of Thailand (60s freefall). No video.",
    price: 9500,
    currency: "THB",
    currency_symbol: "฿",
    altitude: "13,000 ft",
    duration: "4-5 hours",
    inclusions: ["Tandem jump from 13,000 feet", "Certificate", "Insurance"],
    exclusions: ["Media coverage outside your selected package", "Optional Bangkok pickup"],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000003",
    slug: "sea-view-tandem-pattaya-deluxe",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    experience_id: "e0000000-0000-4000-8000-000000000002",
    name: "Sea View Tandem Skydive – Pattaya",
    tier_name: "Deluxe",
    category: "tandem",
    description:
      "The tandem skydive experience over the Gulf of Thailand with handycam video coverage.",
    price: 12500,
    currency: "THB",
    currency_symbol: "฿",
    altitude: "13,000 ft",
    duration: "4-5 hours",
    inclusions: [
      "Tandem jump from 13,000 feet",
      "Handycam video",
      "Certificate",
      "Insurance",
    ],
    exclusions: ["Optional Bangkok pickup"],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000004",
    slug: "sea-view-tandem-pattaya-vip",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    experience_id: "e0000000-0000-4000-8000-000000000002",
    name: "Sea View Tandem Skydive – Pattaya",
    tier_name: "VIP",
    category: "tandem",
    description:
      "Tandem skydive from 13,000 ft with handycam and personal-cameraman coverage, photos and an edited video.",
    price: 14000,
    currency: "THB",
    currency_symbol: "฿",
    altitude: "13,000 ft",
    duration: "4-5 hours",
    inclusions: [
      "Tandem jump from 13,000 feet",
      "Handycam video",
      "Video from the cameraman",
      "Photos and Edited Video",
      "Personal cameraman",
      "Certificate",
      "Insurance",
    ],
    exclusions: ["Optional Bangkok pickup"],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000005",
    slug: "sea-view-tandem-pattaya-double-cameraman",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    experience_id: "e0000000-0000-4000-8000-000000000002",
    name: "Sea View Tandem Skydive – Pattaya",
    tier_name: "Double Cameraman",
    category: "tandem",
    description:
      "Tandem skydive from 13,000 ft with two personal cameramen filming you from different angles, plus handycam video, photos and an edited video.",
    price: 20000,
    currency: "THB",
    currency_symbol: "฿",
    altitude: "13,000 ft",
    duration: "4-5 hours",
    inclusions: [
      "Tandem jump from 13,000 feet",
      "Handycam video",
      "Two personal cameramen",
      "Video from both cameramen",
      "Photos and Edited Video",
      "Certificate",
      "Insurance",
    ],
    exclusions: ["Optional Bangkok pickup"],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000006",
    slug: "mount-abu-tandem-handycam",
    destination_id: "d0000000-0000-4000-8000-000000000003",
    experience_id: "e0000000-0000-4000-8000-000000000003",
    name: "Tandem Skydive — Mount Abu, Rajasthan",
    tier_name: "Handycam Video",
    category: "tandem",
    description:
      "Tandem skydive above the Aravalli landscape at Mount Abu / Abu Road with instructor-recorded handcam video.",
    price: 35400,
    currency: "INR",
    currency_symbol: "₹",
    altitude: "About 10,000 ft",
    duration: "3–4 hours",
    inclusions: [
      "Safety briefing and equipment",
      "Tandem instructor",
      "Freefall, parachute descent and landing",
      "First-jump certificate",
      "Handcam video recording",
    ],
    exclusions: ["Participant insurance"],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000007",
    slug: "mount-abu-tandem-outside-cameraman",
    destination_id: "d0000000-0000-4000-8000-000000000003",
    experience_id: "e0000000-0000-4000-8000-000000000003",
    name: "Tandem Skydive — Mount Abu, Rajasthan",
    tier_name: "Outside Cameraman",
    category: "tandem",
    description:
      "Tandem skydive above the Aravalli landscape at Mount Abu / Abu Road filmed by a separate outside cameraman.",
    price: 47200,
    currency: "INR",
    currency_symbol: "₹",
    altitude: "About 10,000 ft",
    duration: "3–4 hours",
    inclusions: [
      "Safety briefing and equipment",
      "Tandem instructor",
      "Freefall, parachute descent and landing",
      "First-jump certificate",
      "Outside cameraman coverage",
    ],
    exclusions: ["Participant insurance"],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000008",
    slug: "pokhara-nepal-tandem-deluxe",
    destination_id: "d0000000-0000-4000-8000-000000000002",
    experience_id: "e0000000-0000-4000-8000-000000000004",
    name: "Tandem Skydive — Pokhara, Nepal",
    tier_name: "Deluxe",
    category: "tandem",
    description:
      "Tandem skydive above Pokhara with Annapurna and Phewa Lake views and instructor handcam video coverage.",
    price: 750,
    currency: "USD",
    currency_symbol: "$",
    altitude: "13,000 ft, as advertised",
    duration: "3 hours",
    inclusions: [
      "Tandem jump from 13,000 ft",
      "Instructor handcam video",
      "Hotel pickup and drop in Pokhara",
      "Jump Certificate",
      "Insurance",
    ],
    exclusions: [
      "Accommodation and meals",
      "Transport to Pokhara",
      "Personal expenses and tips",
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000009",
    slug: "pokhara-nepal-tandem-vip",
    destination_id: "d0000000-0000-4000-8000-000000000002",
    experience_id: "e0000000-0000-4000-8000-000000000004",
    name: "Tandem Skydive — Pokhara, Nepal",
    tier_name: "VIP (Most booked)",
    category: "tandem",
    description:
      "Handcam plus one dedicated camera flyer and an edited highlight reel with music above Pokhara and the Himalayas.",
    price: 900,
    currency: "USD",
    currency_symbol: "$",
    altitude: "13,000 ft, as advertised",
    duration: "3 hours",
    inclusions: [
      "Tandem jump from 13,000 ft",
      "Instructor handcam video",
      "Hotel pickup and drop in Pokhara",
      "Jump Certificate",
      "Insurance",
      "One dedicated cameraman",
      "Edited highlight reel with music",
    ],
    exclusions: [
      "Accommodation and meals",
      "Transport to Pokhara",
      "Personal expenses and tips",
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000010",
    slug: "pokhara-nepal-tandem-platinum",
    destination_id: "d0000000-0000-4000-8000-000000000002",
    experience_id: "e0000000-0000-4000-8000-000000000004",
    name: "Tandem Skydive — Pokhara, Nepal",
    tier_name: "Platinum",
    category: "tandem",
    description:
      "Handcam plus two dedicated camera flyers, edited multi-angle aerial footage and first-slot priority of the day.",
    price: 1200,
    currency: "USD",
    currency_symbol: "$",
    altitude: "13,000 ft, as advertised",
    duration: "3 hours",
    inclusions: [
      "Tandem jump from 13,000 ft",
      "Instructor handcam video",
      "Hotel pickup and drop in Pokhara",
      "Jump Certificate",
      "Insurance",
      "Two dedicated cameramen",
      "Edited highlight reel with music",
      "First slot of the day",
      "Multi angle and aerial footage",
    ],
    exclusions: [
      "Accommodation and meals",
      "Transport to Pokhara",
      "Personal expenses and tips",
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000011",
    slug: "aff-course-pattaya",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    experience_id: "e0000000-0000-4000-8000-000000000005",
    name: "AFF Course",
    tier_name: "7 Jumps · Equipment Included",
    category: "course",
    description:
      "Accelerated Freefall course in Pattaya for beginner student skydivers covering ground school and AFF levels 1–7.",
    price: 85800,
    currency: "THB",
    currency_symbol: "฿",
    altitude: "13,000 ft",
    duration: "8 days",
    inclusions: [
      "Introductory tandem jump",
      "On-site ground school",
      "AFF levels 1–7",
      "Instructor briefings and feedback",
      "Student equipment rental",
      "Radio-assisted landings",
    ],
    exclusions: [
      "A License progression beyond AFF",
      "Accommodation and transfers",
      "Airfare and entry fees",
      "Repeat jumps and USPA fees",
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
  {
    id: "a0000000-0000-4000-8000-000000000012",
    slug: "a-license-course-pattaya",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    experience_id: "e0000000-0000-4000-8000-000000000006",
    name: "A License Course",
    tier_name: "25 Jumps · USPA A License",
    category: "course",
    description:
      "Full 25-jump USPA A License training progression in Pattaya with ground school, instructor-led jumps and student gear rental.",
    price: 155800,
    currency: "THB",
    currency_symbol: "฿",
    altitude: "13,000 ft",
    duration: "16 days",
    inclusions: [
      "Tandem jump",
      "Ground School",
      "Instructor-led training jumps",
      "A License training progression",
      "Student equipment rental",
      "Packing & radio landing guidance",
    ],
    exclusions: [
      "Accommodation and transfers",
      "Airfare and entry fees",
      "Meals and personal spending",
      "USPA membership & license fees",
      "Repeat and additional jumps",
    ],
    image_url:
      "https://v2studio.greedyadventures.com/api/public/media/f69dea6e-c0f4-4201-b63f-7c5e9cd6809d",
    is_active: true,
    created_at: TIMESTAMP,
    updated_at: TIMESTAMP,
  },
];

export const VERIFIED_REELS: MediaItem[] = [
  {
    id: "reel-1",
    type: "video",
    title: "Tandem jump",
    caption: "Out the door at 13,000 ft and straight into the clouds.",
    country_name: "Thailand",
    country_code: "th",
    url: "https://greedyadventures.com/media/reels/thailand_tandem2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_tandem2.jpg",
  },
  {
    id: "reel-2",
    type: "video",
    title: "Tandem jump",
    caption: "Nervous on the ground, high-fives after.",
    country_name: "India",
    country_code: "in",
    url: "https://greedyadventures.com/media/reels/india_tandem2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/india_tandem2.jpg",
  },
  {
    id: "reel-3",
    type: "video",
    title: "A License course",
    caption: "First freefall, an instructor holding on.",
    country_name: "Thailand",
    country_code: "th",
    url: "https://greedyadventures.com/media/reels/thailand_student_1.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_student_1.jpg",
  },
  {
    id: "reel-4",
    type: "video",
    title: "Wind tunnel",
    caption: "Head-down flying indoors, no plane needed.",
    country_name: "Russia",
    country_code: "ru",
    url: "https://greedyadventures.com/media/reels/russia_windtunnel.mp4",
    poster_url: "https://greedyadventures.com/media/reels/russia_windtunnel.jpg",
  },
  {
    id: "reel-5",
    type: "video",
    title: "Tandem jump",
    caption: "Pulling faces in the plane, all smiles under canopy.",
    country_name: "Thailand",
    country_code: "th",
    url: "https://greedyadventures.com/media/reels/thailand3.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand3.jpg",
  },
  {
    id: "reel-6",
    type: "video",
    title: "Tandem jump",
    caption: "A first jump with friends and a soft landing.",
    country_name: "India",
    country_code: "in",
    url: "https://greedyadventures.com/media/reels/india_tandem.mp4",
    poster_url: "https://greedyadventures.com/media/reels/india_tandem.jpg",
  },
  {
    id: "reel-7",
    type: "video",
    title: "Student course",
    caption: "Under canopy, then a first landing on the field.",
    country_name: "Russia",
    country_code: "ru",
    url: "https://greedyadventures.com/media/reels/russia_tandem.mp4",
    poster_url: "https://greedyadventures.com/media/reels/russia_tandem.jpg",
  },
  {
    id: "reel-8",
    type: "video",
    title: "A License course",
    caption: "Flying solo above the Thai coast.",
    country_name: "Thailand",
    country_code: "th",
    url: "https://greedyadventures.com/media/reels/thailand_student_2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_student_2.jpg",
  },
  {
    id: "reel-9",
    type: "video",
    title: "Student course",
    caption: "Ground drills first, then the wind tunnel.",
    country_name: "Russia",
    country_code: "ru",
    url: "https://greedyadventures.com/media/reels/russia_student2.mp4",
    poster_url: "https://greedyadventures.com/media/reels/russia_student2.jpg",
  },
  {
    id: "reel-10",
    type: "video",
    title: "Tandem jump",
    caption: "Thumbs up at the door, then a minute of freefall.",
    country_name: "Thailand",
    country_code: "th",
    url: "https://greedyadventures.com/media/reels/thailand_tandem.mp4",
    poster_url: "https://greedyadventures.com/media/reels/thailand_tandem.jpg",
  },
  {
    id: "reel-11",
    type: "video",
    title: "Student course",
    caption: "Just landed and still laughing.",
    country_name: "Russia",
    country_code: "ru",
    url: "https://greedyadventures.com/media/reels/russia_student.mp4",
    poster_url: "https://greedyadventures.com/media/reels/russia_student.jpg",
  },
];

export const VERIFIED_BLOG_POSTS = [
  {
    slug: "skydiving-in-dubai-palm-dropzone",
    title: "Skydiving in Dubai: Ultimate Guide to Palm Dropzone",
    category: "Tandem Skydiving",
    readTime: "3 min read",
    imageUrl:
      "https://greedyadventures.com/_next/static/immutable/media/cover.16vlvnbo7w_8x.webp",
    imageAlt:
      "A smiling tandem pair in freefall, arms out, with Palm Jumeirah far below",
    href: "https://greedyadventures.com/blog/skydiving-in-dubai-palm-dropzone",
  },
  {
    slug: "what-is-aff-course",
    title: "What is an AFF Course? Your Complete Guide to Learning Solo Skydiving",
    category: "Solo Skydiving",
    readTime: "8 min read",
    imageUrl:
      "https://greedyadventures.com/_next/static/immutable/media/cover.0f538zve0k5oz.webp",
    imageAlt:
      "An AFF student in a green rig held by two instructors in freefall, high above fields under a blue sky",
    href: "https://greedyadventures.com/blog/what-is-aff-course",
  },
  {
    slug: "skydiving-nepal-pokhara",
    title: "Skydiving in Nepal: Complete Guide to Pokhara",
    category: "Tandem Skydiving",
    readTime: "2 min read",
    imageUrl:
      "https://greedyadventures.com/_next/static/immutable/media/cover.0ivocri9fbr-p.webp",
    imageAlt:
      "A tandem pair in freefall with the snow-capped Annapurna range behind",
    href: "https://greedyadventures.com/blog/skydiving-nepal-pokhara",
  },
];

export const VERIFIED_FAQS: Faq[] = [
  // Dubai
  {
    id: "f0000000-0000-4000-8000-000000000001",
    destination_id: "d0000000-0000-4000-8000-000000000004",
    question: "Is tandem suitable for beginners in Dubai?",
    answer:
      "Yes. You jump attached to an instructor who manages deployment and landing.",
    category: "Dubai",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000002",
    destination_id: "d0000000-0000-4000-8000-000000000004",
    question: "What weight and BMI limits apply at Palm Dropzone, Dubai?",
    answer:
      "Women: up to 90 kg and BMI 27.5. Men: up to 100 kg and BMI 30. Measurements include clothing and shoes.",
    category: "Dubai",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000003",
    destination_id: "d0000000-0000-4000-8000-000000000004",
    question: "When will Dubai photos and video arrive?",
    answer:
      "The operator normally emails standard photos and video within 48 hours.",
    category: "Dubai",
    created_at: TIMESTAMP,
  },
  // Pattaya Tandem
  {
    id: "f0000000-0000-4000-8000-000000000004",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    question: "Where does the Pattaya tandem activity take place?",
    answer:
      "The experience takes place with Dropzone Thailand in the Pattaya / Rayong area of Thailand.",
    category: "Pattaya",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000005",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    question: "Which Pattaya tandem package should I choose?",
    answer:
      "Choose ECO for the tandem jump and certificate (฿9,500), Deluxe for handycam video (฿12,500), VIP for handycam + personal cameraman photos and edited video (฿14,000), or Double Cameraman for two cameramen (฿20,000).",
    category: "Pattaya",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000006",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    question: "Is Bangkok pickup available for Pattaya skydiving?",
    answer:
      "Bangkok pickup can be requested. Dropzone Thailand will contact you to confirm the transfer arrangements and quote the additional cost.",
    category: "Pattaya",
    created_at: TIMESTAMP,
  },
  // Pattaya Courses
  {
    id: "f0000000-0000-4000-8000-000000000007",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    question: "Does completing the AFF Course give me an A License?",
    answer:
      "No. AFF is the initial student training path (levels 1–7 over ~8 days). Further jumps, skills, checks and instructor sign-offs are needed for the USPA A License, and that full progression is not included in the AFF package.",
    category: "Courses",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000008",
    destination_id: "d0000000-0000-4000-8000-000000000001",
    question: "How long should I allow for the A License Course in Pattaya?",
    answer:
      "Plan around 16 days and allow extra time for weather and individual progression. Completing 25 jumps does not automatically earn the license—you must also complete the required skills, exams and instructor sign-offs.",
    category: "Courses",
    created_at: TIMESTAMP,
  },
  // Mount Abu
  {
    id: "f0000000-0000-4000-8000-000000000009",
    destination_id: "d0000000-0000-4000-8000-000000000003",
    question: "What are the altitude and weight limits for Mount Abu skydiving?",
    answer:
      "The advertised jump altitude is approximately 10,000 feet above ground (~30 seconds of freefall). Maximum weight is 113 kg, with weight surcharges for the 95–104 kg and 105–113 kg bands. Minimum age is 12+ (with guardian consent for 12–17).",
    category: "Mount Abu",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000010",
    destination_id: "d0000000-0000-4000-8000-000000000003",
    question: "Is insurance included in the Mount Abu tandem skydive?",
    answer:
      "No. The Mount Abu operator does not provide participant skydiving insurance; check suitable cover independently.",
    category: "Mount Abu",
    created_at: TIMESTAMP,
  },
  // Nepal
  {
    id: "f0000000-0000-4000-8000-000000000011",
    destination_id: "d0000000-0000-4000-8000-000000000002",
    question: "Are hotel transfers included in Pokhara, Nepal?",
    answer:
      "All Pokhara packages include return transfers within Pokhara valley. Guests outside the valley meet at the Pame dropzone. Weight limit is 95 kg including clothing.",
    category: "Nepal",
    created_at: TIMESTAMP,
  },
  // General & Policies
  {
    id: "f0000000-0000-4000-8000-000000000012",
    destination_id: null,
    question: "What happens if weather prevents my jump?",
    answer:
      "If your load or activity is held for weather, you can wait for the next window the same day at no cost, move to any other date at no cost, or take a full refund of anything you have paid. There is no admin fee for a weather move.",
    category: "Policies",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000013",
    destination_id: null,
    question: "How do booking requests and payments work?",
    answer:
      "Submitting a booking sends a request for your preferred date and participants. Nothing is charged online and no card details are collected—you pay as shown on your booking, usually to the operator on the day, once the operator confirms your slot.",
    category: "Policies",
    created_at: TIMESTAMP,
  },
  {
    id: "f0000000-0000-4000-8000-000000000014",
    destination_id: null,
    question: "Can I wear glasses or take my phone on a tandem jump?",
    answer:
      "Protective goggles fit over prescription glasses or contact lenses. Personal phones and cameras cannot be taken on the jump; choose a package filming option instead.",
    category: "Safety",
    created_at: TIMESTAMP,
  },
];

export const VERIFIED_KNOWLEDGE_DOCS: KnowledgeDocument[] = [
  {
    id: "c0000000-0000-4000-8000-000000000001",
    title: "Greedy Adventures Cancellation Policy",
    content:
      "Weather & Safety: Activities run only in safe conditions decided by the operator on the ground. If weather stops the activity, you can wait for the next same-day window at no cost, move to another date at no cost, or receive a full refund of anything paid. Single-day activities cancelled with more than 48 hours' notice have nothing to pay. Courses cancelled more than 7 days before start date refund any deposit in full. A no-show is treated as same-day cancellation. Travel insurance covering skydiving is strongly recommended.",
    source_url: "https://greedyadventures.com/cancellations",
    category: "policy",
    updated_at: TIMESTAMP,
  },
  {
    id: "c0000000-0000-4000-8000-000000000002",
    title: "Greedy Adventures Terms & Booking Workflow",
    content:
      "Greedy Adventures arranges Activities with vetted Operators (dropzones, schools, tandem instructors). Submitting a Booking creates a request for a preferred date and participants—it is confirmed only once confirmed with the Operator (e.g. via WhatsApp). Nothing is charged on this website and no payment card details are collected; payment is usually made directly to the Operator on the day in the original quoted currency (no currency conversion). General requirements: 18+ with valid photo ID (unless an operator explicitly lists guardian consent such as Mount Abu 12+), general 100 kg tandem harness/canopy limit (Mount Abu allows up to 113 kg with surcharges; Pokhara states 95 kg; Dubai states Women 90 kg / BMI 27.5 and Men 100 kg / BMI 30), and zero alcohol/drugs.",
    source_url: "https://greedyadventures.com/terms",
    category: "terms",
    updated_at: TIMESTAMP,
  },
  {
    id: "c0000000-0000-4000-8000-000000000003",
    title: "Pricing & Currency Reference",
    content:
      "Verified package pricing in original currencies: Dubai Palm Tandem Skydive (Photos & Video) AED 2,749 (destination card notes From AED 2,199). Pattaya Sea View Tandem Skydive: ECO ฿9,500, Deluxe ฿12,500, VIP ฿14,000, Double Cameraman ฿20,000. Pattaya AFF Course (7 jumps, ~8 days): ฿85,800. Pattaya A License Course (25 jumps, ~16 days): ฿155,800. Mount Abu Tandem Skydive: Handycam Video ₹35,400, Outside Cameraman ₹47,200 (destination card notes From ₹29,999). Pokhara Nepal Tandem Skydive: Deluxe $750, VIP $900, Platinum $1,200 (destination card notes From US$400). Indonesia and Russia have no active skydiving packages listed yet.",
    source_url: "https://greedyadventures.com/",
    category: "pricing",
    updated_at: TIMESTAMP,
  },
];
