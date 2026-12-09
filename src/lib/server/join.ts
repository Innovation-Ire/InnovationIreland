import { communities } from '$lib/data/communities';

export const NONE_NEAR_ME = 'none';

export type JoinValues = {
	name: string;
	email: string;
	age: string;
	location: string;
	community: string;
	school: string;
	message: string;
	guardian: boolean;
};

export type JoinErrors = Partial<Record<keyof JoinValues, string>>;

const limits: Partial<Record<keyof JoinValues, number>> = {
	name: 80,
	email: 160,
	location: 80,
	school: 120,
	message: 1500
};

const text = (data: FormData, key: string) => String(data.get(key) ?? '').trim();

export function readJoinForm(data: FormData): JoinValues {
	return {
		name: text(data, 'name'),
		email: text(data, 'email'),
		age: text(data, 'age'),
		location: text(data, 'location'),
		community: text(data, 'community'),
		school: text(data, 'school'),
		message: text(data, 'message'),
		guardian: data.get('guardian') === 'on'
	};
}

export function validateJoin(v: JoinValues): JoinErrors {
	const errors: JoinErrors = {};
	if (!v.name) errors.name = 'Tell us your name.';
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'That email address doesn’t look right.';
	const age = Number(v.age);
	if (!v.age || !Number.isInteger(age) || age < 10 || age > 25) errors.age = 'Enter your age as a number.';
	else if (age < 16 && !v.guardian)
		errors.guardian = 'If you’re under 16, please check with a parent or guardian first.';
	if (!v.location) errors.location = 'Tell us roughly where you are.';
	if (v.community !== NONE_NEAR_ME && !communities.some((c) => c.id === v.community))
		errors.community = 'Pick a community, or “None near me yet”.';
	for (const [key, max] of Object.entries(limits) as [keyof JoinValues, number][]) {
		if (String(v[key]).length > max) errors[key] = `Keep this under ${max} characters.`;
	}
	return errors;
}

export function communityLabel(id: string) {
	if (id === NONE_NEAR_ME) return 'None near me yet';
	const c = communities.find((c) => c.id === id);
	return c ? `${c.name}, ${c.county}` : id;
}

export function joinSubject(v: JoinValues) {
	return `Join request: ${v.name} (${communityLabel(v.community)})`;
}

export function joinBody(v: JoinValues) {
	return [
		`Name: ${v.name}`,
		`Email: ${v.email}`,
		`Age: ${v.age}`,
		`Where they are: ${v.location}`,
		`Community: ${communityLabel(v.community)}`,
		`School: ${v.school || '-'}`,
		Number(v.age) < 16 ? 'Under 16: says a parent or guardian knows' : null,
		'',
		v.message ? `What they'd like to build:\n${v.message}` : 'No message.'
	]
		.filter((line) => line !== null)
		.join('\n');
}

export type MailConfig = { apiKey: string; to: string; from: string };

/** Sends the join request to the team through Resend. Returns false on any failure. */
export async function sendJoinEmail(
	v: JoinValues,
	config: MailConfig,
	fetcher: typeof fetch = fetch
): Promise<boolean> {
	try {
		const res = await fetcher('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${config.apiKey}`,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				from: config.from,
				to: [config.to],
				reply_to: v.email,
				subject: joinSubject(v),
				text: joinBody(v)
			})
		});
		return res.ok;
	} catch {
		return false;
	}
}
