/* Real photography. One entry per file in /static/img - every one of these is
   an actual Innovation Ireland photo, so captions stick to what's in the frame. */

export type Photo = {
	src: string;
	alt: string;
	caption?: string;
};

export const photos = {
	hackclubHackathon: {
		src: '/img/hackclub-hackathon.jpeg',
		alt: 'Young people working on laptops together at the Innovation Ireland × Hack Club hackathon in PorterShed',
	},
	galwayClubEvening: {
		src: '/img/galway-club-evening.jpg',
		alt: 'Members gathered around a table of electronics, robots and a laptop at the Galway club meeting',
		caption: 'Galway club meeting'
	},
	elevenlabsHackathon: {
		src: '/img/elevenlabs-hackathon.jpg',
		alt: 'A group on stage at the ElevenLabs hackathon in front of ElevenLabs and Innovation Ireland branding',
		caption: 'prize awarding'
	},
	dayOneHeadford: {
		src: '/img/day-one-headford.jpg',
		alt: 'A small humanoid robot on a table at the first Headford meeting, with members working behind it',
		caption: 'day one, Headford'
	},
	dayOneBuilding: {
		src: '/img/day-one-building.jpg',
		alt: 'Members building at one of the first Headford sessions',
		caption: 'the first few weeks'
	},
	dayOne: {
		src: '/img/day-one.jpg',
		alt: 'The first Innovation Ireland meeting',
		caption: 'the very first night'
	},
	moyneVilla: {
		src: '/img/moyne-villa-day-one.jpg',
		alt: 'Sunset over the floodlights and pitch at Moyne Villa, the football club whose clubhouse we started in',
		caption: 'Moyne Villa, the club that gave us a room'
	},
	futurehackRoom: {
		src: '/img/futurehack-room.jpg',
		alt: 'Young people working around tables covered in sticky notes at FutureHack',
		caption: 'yeah, this actually happened.'
	},
	futurehackGroup: {
		src: '/img/futurehack-group.jpg',
		alt: 'A large group of young builders with their hands in the air under a FutureHack by Innovation Ireland screen',
		caption: 'everyone, at once'
	},
	futurehackJudges: {
		src: '/img/futurehack-judges.jpg',
		alt: 'Judges at FutureHack',
		caption: 'the judges deciding'
	},
	galwayOpeningDay: {
		src: '/img/galway-opening-day.jpg',
		alt: 'A room full of students at the Galway City opening day',
		caption: 'Galway City, opening day'
	},
	openingDayTalk: {
		src: '/img/opening-day-talk.jpg',
		alt: 'The founder of a game studio giving a talk at the opening day',
		caption: 'a game studio founder, talking to us'
	},
	iseSponsorship: {
		src: '/img/ise-sponsorship-galway.jpg',
		alt: 'ISE sponsorship at the Galway opening day',
		caption: 'ISE, backing the Galway opening day'
	},
	vexSecondPlace: {
		src: '/img/vex-second-place.jpg',
		alt: 'Our team at the VEX robotics competition, where we came second in our first year',
		caption: 'second, first time out'
	},
	vexCompetition: {
		src: '/img/vex-competition.jpg',
		alt: 'Members at the VEX robotics competition',
		caption: 'competition day'
	},
	scifestAwards: {
		src: '/img/scifest-awards.jpg',
		alt: 'Members with six awards won at SciFest, including first and second place',
		caption: 'six of them'
	},
	tecsAwards: {
		src: '/img/tecs-awards.jpg',
		alt: 'Award winners at TECS',
		caption: 'award winners'
	},
	stripeYoungScientist: {
		src: '/img/stripe-young-scientist.jpg',
		alt: 'Members at the Stripe Young Scientist exhibition',
		caption: 'off to the big one'
	},
	laptopSignup: {
		src: '/img/laptop-signup.jpg',
		alt: 'Close-up of hands on a laptop keyboard, signing up for the Hack Club Expedition hackathon',
		caption: 'signing up'
	},
	portershedSpark: {
		src: '/img/portershed-spark.jpg',
		alt: 'Young people working on laptops at tables under a PorterShed Spark sign',
		caption: 'heads down at PorterShed'
	},
	teamAtLaptop: {
		src: '/img/team-at-laptop.jpg',
		alt: 'Three teenagers leaning over a laptop together, smiling at what is on the screen',
		caption: 'it works'
	},
	nightBuildRoom: {
		src: '/img/night-build-room.jpg',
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
