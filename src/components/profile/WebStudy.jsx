import { useInView } from './DeckSlides.jsx';

/*
 * A web project's written case study: challenge, approach and outcome in
 * three columns on stone, and the way through to the live site.
 * Copy: profileWeb.js.
 */
const PARTS = [ [ 'The Challenge', 'challenge' ], [ 'The Approach', 'approach' ], [ 'The Outcome', 'outcome' ] ];

export default function WebStudy( { s, cat } ) {
	const ref = useInView( 0.25 );
	return (
		<section className="cpSlide cpStudy" ref={ ref } data-slide={ `${ s.word } — case study` } data-cat={ cat } aria-label={ `${ s.title }: case study` }>
			<div className="cpStudy_inner">
				<h3 className="cpStudy_title">{ s.title }</h3>
				<div className="cpStudy_row">
					{ PARTS.map( ( [ head, key ] ) => (
						<div key={ key } className="cpStudy_part">
							<h4 className="tbLabel">{ head }</h4>
							<p>{ s.study[ key ] }</p>
						</div>
					) ) }
				</div>
				<a className="cpStudy_link" href={ s.url } target="_blank" rel="noopener noreferrer">Visit the live site <span aria-hidden="true">↗</span></a>
			</div>
		</section>
	);
}
