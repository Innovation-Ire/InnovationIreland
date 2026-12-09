import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { readJoinForm, validateJoin, sendJoinEmail, joinSubject, joinBody } from '$lib/server/join';
import { links, mailto } from '$lib/data/site';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		const data = await request.formData();

		// honeypot: people never see this field, bots fill it in
		if (String(data.get('website') ?? '').trim()) return { sent: true };

		const values = readJoinForm(data);
		const errors = validateJoin(values);
		if (Object.keys(errors).length > 0) return fail(400, { values, errors });

		const apiKey = env.RESEND_API_KEY;
		if (apiKey) {
			const sent = await sendJoinEmail(
				values,
				{
					apiKey,
					to: env.JOIN_TO_EMAIL || links.contactEmail,
					from: env.JOIN_FROM_EMAIL || 'Innovation Ireland <onboarding@resend.dev>'
				},
				fetch
			);
			if (sent) return { sent: true, name: values.name };
		}

		// no email service set up (or it failed): hand the visitor a ready-made email instead
		return { sent: false, name: values.name, fallback: mailto(joinSubject(values), joinBody(values)) };
	}
};
