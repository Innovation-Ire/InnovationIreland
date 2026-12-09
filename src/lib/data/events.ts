import { photos } from './photos';
import raw from './events.json';

/* The actual event content lives in events.json, not here, so it can be
   edited without touching TypeScript - by hand, or via `npm run add-event`.
   This file just adds the types on top. */

export type UpcomingEvent = {
	name: string;
	city: string;
	venue: string;
	audience: string;
	when: string;
	/** empty string means "no note" */
	dateNote: string;
	description: string;
	cta: string;
	href: string;
	/** optional downloadable extra, e.g. a sponsorship pack */
	pdf?: string;
	pdfLabel?: string;
};

export type PastEvent = {
	title: string;
	place: string;
	photo: keyof typeof photos;
	tilt: number;
};

/* Events that have happened, with a short write-up. Newest first by `date`. */
export type RecentEvent = {
	name: string;
	/** ISO date the event started, used only for sorting */
	date: string;
	when: string;
	venue: string;
	/** who it was run with; empty string means no partner line */
	with: string;
	summary: string;
	photo?: keyof typeof photos;
	photoPosition?: string;
	writeup?: string;
	/** optional link to more about it; empty string means none */
	href: string;
};

/* Soonest first - this drives which one gets the big featured card. */
export const upcomingEvents: UpcomingEvent[] = raw.upcomingEvents;

export const recentEvents: RecentEvent[] = [...(raw.recentEvents as RecentEvent[])].sort((a, b) =>
	b.date.localeCompare(a.date)
);

/* Real photographs from events we've actually run. `photo` must match a key
   in src/lib/data/photos.ts. */
export const pastEvents: PastEvent[] = raw.pastEvents as PastEvent[];
