import type { Picture } from '@sveltejs/enhanced-img';

/* Real photography. One entry per file in src/lib/assets/photos - every one of
   these is an actual Innovation Ireland photo, so captions stick to what's in the frame.

   Files are resized and converted to AVIF/WebP at build time; render them with
   <Photo> (src/lib/components/Photo.svelte), never a plain <img>. To add one, drop
   the original into src/lib/assets/photos and add an entry below. */

const files = import.meta.glob<{ default: Picture }>('../assets/photos/*.{jpg,jpeg}', {
	eager: true,
	query: { enhanced: true, w: '1600;1200;800;400' }
});

function pic(file: string): Picture {
	const mod = files[`../assets/photos/${file}`];
	if (!mod) throw new Error(`Missing photo file: src/lib/assets/photos/${file}`);
	return mod.default;
}

export type Photo = {
	src: Picture;
	alt: string;
	caption?: string;
};

export const photos = {
	hackclubHackathon: {
		src: pic('hackclub-hackathon.jpeg'),
		alt: 'Young people working on laptops together at the Innovation Ireland × Hack Club hackathon in PorterShed',
	},
	galwayClubEvening: {
		src: pic('galway-club-evening.jpg'),
		alt: 'Members gathered around a table of electronics, robots and a laptop at the Galway club meeting',
		caption: 'Galway club meeting'
	},
	elevenlabsHackathon: {
		src: pic('elevenlabs-hackathon.jpg'),
		alt: 'A group on stage at the ElevenLabs hackathon in front of ElevenLabs and Innovation Ireland branding',
		caption: 'prize awarding'
	},
	dayOneHeadford: {
		src: pic('day-one-headford.jpg'),
		alt: 'A small humanoid robot on a table at the first Headford meeting, with members working behind it',
		caption: 'day one, Headford'
	},
	dayOneBuilding: {
		src: pic('day-one-building.jpg'),
		alt: 'Members building at one of the first Headford sessions',
		caption: 'the first few weeks'
	},
	dayOne: {
		src: pic('day-one.jpg'),
		alt: 'The first Innovation Ireland meeting',
		caption: 'the very first night'
	},
	moyneVilla: {
		src: pic('moyne-villa-day-one.jpg'),
		alt: 'Sunset over the floodlights and pitch at Moyne Villa, the football club whose clubhouse we started in',
		caption: 'Moyne Villa, the club that gave us a room'
	},
	futurehackRoom: {
		src: pic('futurehack-room.jpg'),
		alt: 'Young people working around tables covered in sticky notes at FutureHack',
		caption: 'yeah, this actually happened.'
	},
	futurehackGroup: {
		src: pic('futurehack-group.jpg'),
		alt: 'A large group of young builders with their hands in the air under a FutureHack by Innovation Ireland screen',
		caption: 'everyone, at once'
	},
	futurehackJudges: {
		src: pic('futurehack-judges.jpg'),
		alt: 'Judges at FutureHack',
		caption: 'the judges deciding'
	},
	galwayOpeningDay: {
		src: pic('galway-opening-day.jpg'),
		alt: 'A room full of students at the Galway City opening day',
		caption: 'Galway City, opening day'
	},
	openingDayTalk: {
		src: pic('opening-day-talk.jpg'),
		alt: 'The founder of a game studio giving a talk at the opening day',
		caption: 'a game studio founder, talking to us'
	},
	iseSponsorship: {
		src: pic('ise-sponsorship-galway.jpg'),
		alt: 'ISE sponsorship at the Galway opening day',
		caption: 'ISE, backing the Galway opening day'
	},
	vexSecondPlace: {
		src: pic('vex-second-place.jpg'),
		alt: 'Our team at the VEX robotics competition, where we came second in our first year',
		caption: 'second, first time out'
	},
	vexCompetition: {
		src: pic('vex-competition.jpg'),
		alt: 'Members at the VEX robotics competition',
		caption: 'competition day'
	},
	scifestAwards: {
		src: pic('scifest-awards.jpg'),
		alt: 'Members with six awards won at SciFest, including first and second place',
		caption: 'six of them'
	},
	tecsAwards: {
		src: pic('tecs-awards.jpg'),
		alt: 'Award winners at TECS',
		caption: 'award winners'
	},
	stripeYoungScientist: {
		src: pic('stripe-young-scientist.jpg'),
		alt: 'Members at the Stripe Young Scientist exhibition',
		caption: 'off to the big one'
	},
	laptopSignup: {
		src: pic('laptop-signup.jpg'),
		alt: 'Close-up of hands on a laptop keyboard, signing up for the Hack Club Expedition hackathon',
		caption: 'signing up'
	},
	portershedSpark: {
		src: pic('portershed-spark.jpg'),
		alt: 'Young people working on laptops at tables under a PorterShed Spark sign',
		caption: 'heads down at PorterShed'
	},
	teamAtLaptop: {
		src: pic('team-at-laptop.jpg'),
		alt: 'Three teenagers leaning over a laptop together, smiling at what is on the screen',
		caption: 'it works'
	},
	nightBuildRoom: {
		src: pic('night-build-room.jpg'),
		alt: 'A group of teenagers around a table of laptops in a meeting room at night, one standing and talking',
		caption: 'late night build'
	}
} as const;

export type PhotoKey = keyof typeof photos;

/* The scrolling photo strip. Hand-picked: only shots with people building,
   in focus and big enough to fill a tile. Entries alternate between the two
   rows, and the middle of the list is on screen longest, so the best go there. */
export const railPhotos: PhotoKey[] = [
	'dayOneHeadford',
	'futurehackJudges',
	'galwayOpeningDay',
	'vexSecondPlace',
	'nightBuildRoom',
	'teamAtLaptop',
	'portershedSpark',
	'laptopSignup',
	'futurehackGroup',
	'futurehackRoom',
	'dayOneBuilding',
	'stripeYoungScientist',
	'tecsAwards',
	'openingDayTalk',
	'vexCompetition'
];
