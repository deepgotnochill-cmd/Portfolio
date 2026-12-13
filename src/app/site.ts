// Both Vercel aliases serve the same site. Publish a single canonical origin.
export const base = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://deepdattachaudhury.vercel.app').origin
