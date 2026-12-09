export type Community = {
	id: string;
	name: string;
	county: string;
	/* how often the group meets - left blank until each community confirms
	   its own schedule, rather than claiming "weekly" for all of them */
	frequency: string;
	blurb: string;
	/* real coordinates, used to place the community on the 3D map */
	lat: number;
	lon: number;
	status: 'live' | 'soon';
};

export const communities: Community[] = [
	{
		id: 'galway-city',
		name: 'Galway City',
		county: 'Co. Galway',
		frequency: '',
		/* TODO: replace with a description written by the people who run this group. */
		blurb: 'A group in the city. Bring a project, or come and find one.',
		lat: 53.2707,
		lon: -9.0568,
		status: 'live'
	},
	{
		id: 'ballina',
		name: 'Ballina',
		county: 'Co. Mayo',
		frequency: '',
		/* TODO: replace with a description written by the people who run this group. */
		blurb: 'Student-run build nights in north Mayo.',
		lat: 54.1149,
		lon: -9.155,
		status: 'live'
	},
	{
		id: 'laois',
		name: 'Laois',
		county: 'Co. Laois',
		frequency: '',
		/* TODO: replace with a description written by the people who run this group. */
		blurb: 'A group in the midlands.',
		lat: 53.0344,
		lon: -7.2998,
		status: 'live'
	},
	{
		id: 'ennis',
		name: 'Ennis',
		county: 'Co. Clare',
		frequency: '',
		/* TODO: replace with a description written by the people who run this group. */
		blurb: 'A group in Ennis, building whatever people turn up with.',
		lat: 52.8436,
		lon: -8.9864,
		status: 'live'
	}
];

/* Where it started - shown on the map, but not a community you can join. */
export const origin = { name: 'Headford', county: 'Co. Galway', lat: 53.4692, lon: -9.1094 };

/* Communities that exist as conversations, not yet as rooms.
   TODO: confirm which of these we can name publicly. */
export const comingSoon = 'More on the way';
