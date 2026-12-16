import { PROJECTS } from '../components/work/WebProjects.jsx';

/*
 * The Corporate Profile's Web chapter. Copy, figures, tags and links come from
 * the web page's own list (WebProjects.jsx), so they are edited in one place;
 * this adds what only the deck needs, in deck order:
 *   cover — the title slide (see profileCovers.js)
 *   study — the written case study. Facts come from each live site: no traffic
 *           or sales results are claimed, as none are on record.
 * Each project's screens are the `web-<id>` gallery in profileGalleries.js.
 */
const WEB = [
	{
		id: 'maldives', accent: '#d5133a',
		cover: { bg: '#0f7c8c', ink: '#ffffff', top: 'Visiting', bottom: 'Maldives' },
		study: {
			challenge: 'Most Maldives travel content sells resorts. Visiting Maldives set out to show everything beyond them: local islands, public ferries, reefs and heritage, for travellers planning the trip themselves.',
			approach: 'We organised the country around four ways in: marine life, heritage, local islands and adventure. Each carries its best season, and every guide shows its atoll and reading time. Saved guides and a planning hub cover visas, transfers, money and weather.',
			outcome: 'An independent guide in English and Dhivehi that takes a reader from a first idea to a planned trip, with sources shown for its figures.'
		}
	},
	{
		id: 'highrise', accent: '#0a84d6',
		cover: { bg: '#0b5fa5', ink: '#ffffff', top: 'Highrise', bottom: 'International' },
		study: {
			challenge: 'Highrise runs events for clients and also owns its own: awards, trade expos, a concert series and travel publications. The site had to present all of it as one company, not a list of logos.',
			approach: 'We led with the record, then gave each flagship its own profile with its history, cadence and a partner route. A portfolio of landmark productions and a leadership section back it up, with an inquiry button on every screen.',
			outcome: 'One corporate home where a sponsor, exhibitor or client can find the right event and start an inquiry.'
		}
	},
	{
		id: 'bigman', accent: '#f5a81c',
		cover: { bg: '#f2a516', ink: '#14100a', top: 'Big Man', bottom: '& Co' },
		study: {
			challenge: 'Big Man serves two audiences: diners on Chaandhanee Magu in Malé, and delivery customers in Hulhumalé. Each has its own menu and prices, and a build-your-own burger multiplies the choices.',
			approach: 'We put the food first with full-bleed photography and big, blunt type. The signatures come with starting prices, the in-house and delivery menus are clearly split, and visitors can jump straight to any section or order online.',
			outcome: 'Sixteen priced menu sections online, with both menus as PDFs and an order button always in reach.'
		}
	},
	{
		id: 'tizam', accent: '#c9a15a',
		cover: { bg: '#342d28', ink: '#e9cf9c', top: 'Tizam', bottom: 'Jewellery' },
		study: {
			challenge: 'Fine jewellery is bought on trust. Tizam, by Gem Paradise, needed a site that carries the feel of its Colombo atelier to buyers who may never visit it in person.',
			approach: 'We built a calm, editorial experience around close-up photography, with Ceylon provenance and 18-karat craft explained plainly. The lookbook filters by stone, and a private list and consultation page replace a hard sell.',
			outcome: 'A 43-piece digital lookbook that leads to a conversation: a bespoke commission, in person or online.'
		}
	},
	{
		id: 'cargoworld', accent: '#ffe500',
		cover: { bg: '#1f3a8c', ink: '#ffe500', top: 'Cargo', bottom: 'World Wide' },
		study: {
			challenge: 'Freight sites tend to read alike. Cargo World Wide has a real difference to show: its own US warehouses and trucks, so cargo never changes hands at the port.',
			approach: 'We made that the headline, then drew it: a transit map of every lane from Colombo, and a six-step journey from quote to delivery. A guided quote form builds the shipment one question at a time, and tracking sits in the header.',
			outcome: 'A site that explains door-to-door freight at a glance and turns a visitor into a structured quote request.'
		}
	}
];

export default WEB.map( ( w ) => {
	const p = PROJECTS.find( ( x ) => x.id === w.id );
	return {
		...w,
		web: true, type: 'Web Project', word: p.name, title: p.name, client: p.kind,
		year: p.place, // sits where a campaign's year does
		text: p.text.replaceAll( '**', '' ), tags: p.tags, url: p.url,
		kpis: p.stats.slice( 0, 3 ), kpiHead: 'In numbers',
		imgs: [ `/assets/profile/web/${ w.id }-desk.webp`, `/assets/profile/web/${ w.id }-mob.webp` ],
		spreads: [ `web-${ w.id }` ]
	};
} );
