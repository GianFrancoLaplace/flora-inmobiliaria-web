import { Cactus_Classical_Serif, Plus_Jakarta_Sans } from 'next/font/google';

export const cactus = Cactus_Classical_Serif({
	weight: '400',
	subsets: ['latin'],
	variable: '--font-display',
	display: 'swap',
});

export const jakarta = Plus_Jakarta_Sans({
	weight: ['400', '500', '600', '700', '800'],
	subsets: ['latin'],
	variable: '--font-sans',
	display: 'swap',
});
