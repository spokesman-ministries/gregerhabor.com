/**
 * Prof. Gregory E. Erhabor — Academic Portfolio
 * Front-end interactions: sticky header, scroll progress, mobile menu,
 * scroll-reveal, count-up metrics, and scrollspy (nav + detail TOC).
 * Vanilla JS, no dependencies. Respects prefers-reduced-motion.
 */
( function () {
	'use strict';

	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	/* ---- mobile menu ---- */
	var header = document.querySelector( 'header.mast' );
	var burger = document.querySelector( '.burger' );
	if ( header && burger ) {
		burger.addEventListener( 'click', function () {
			var open = header.classList.toggle( 'nav-open' );
			burger.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		} );
		header.querySelectorAll( 'nav a' ).forEach( function ( a ) {
			a.addEventListener( 'click', function () {
				header.classList.remove( 'nav-open' );
				burger.setAttribute( 'aria-expanded', 'false' );
			} );
		} );
	}

	/* ---- sticky header + scroll progress ---- */
	var bar = document.getElementById( 'progressBar' );
	function onScroll() {
		var y = window.scrollY || window.pageYOffset;
		if ( header ) {
			header.classList.toggle( 'scrolled', y > 60 );
		}
		if ( bar ) {
			var h = document.documentElement.scrollHeight - window.innerHeight;
			bar.style.width = ( h > 0 ? ( y / h * 100 ) : 0 ) + '%';
		}
	}
	window.addEventListener( 'scroll', onScroll, { passive: true } );
	onScroll();

	/* ---- scrollspy (works for nav anchors AND detail-page TOC) ---- */
	function spy( links ) {
		var sections = links
			.map( function ( a ) {
				var href = a.getAttribute( 'href' ) || '';
				return href.charAt( 0 ) === '#' && href.length > 1 ? document.querySelector( href ) : null;
			} )
			.filter( Boolean );
		if ( ! ( 'IntersectionObserver' in window ) || ! sections.length ) {
			return;
		}
		var io = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( e ) {
					if ( e.isIntersecting ) {
						links.forEach( function ( a ) {
							a.classList.toggle( 'active', a.getAttribute( 'href' ) === '#' + e.target.id );
						} );
					}
				} );
			},
			{ threshold: 0.2, rootMargin: '-20% 0px -55% 0px' }
		);
		sections.forEach( function ( s ) {
			io.observe( s );
		} );
	}
	spy( Array.prototype.slice.call( document.querySelectorAll( '.mast nav a[href^="#"]' ) ) );
	spy( Array.prototype.slice.call( document.querySelectorAll( '.toc a[href^="#"]' ) ) );

	if ( reduce ) {
		return;
	}

	/* ---- scroll-reveal ---- */
	document.body.classList.add( 'has-reveal' );
	var groups = [
		'sec-head', 'profile', 'fact', 'tl-row', 'metric', 'vol', 'role', 'coach', 'litbook-item',
		'bookcard', 'talk', 'honour', 'ministry', 'contact-item', 'contact-form', 'footer-col',
		'more-card', 'entry-h2', 'entry-p', 'entry-ul', 'entry-quote', 'entry-figure'
	];
	var revealEls = [];
	groups.forEach( function ( sel ) {
		document.querySelectorAll( '[data-reveal="' + sel + '"]' ).forEach( function ( el, i ) {
			el.classList.add( 'reveal' );
			el.style.transitionDelay = ( ( i % 6 ) * 70 ) + 'ms';
			revealEls.push( el );
		} );
	} );
	if ( 'IntersectionObserver' in window ) {
		var io = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( e ) {
					if ( e.isIntersecting ) {
						e.target.classList.add( 'in' );
						io.unobserve( e.target );
					}
				} );
			},
			{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
		);
		revealEls.forEach( function ( el ) {
			io.observe( el );
		} );
	} else {
		revealEls.forEach( function ( el ) {
			el.classList.add( 'in' );
		} );
	}

	/* ---- count-up for metric numbers ---- */
	function animateCount( el ) {
		var raw = el.getAttribute( 'data-val' ) || el.textContent;
		var m = String( raw ).match( /([\d,]+)(.*)/ );
		if ( ! m ) {
			return;
		}
		var target = parseInt( m[ 1 ].replace( /,/g, '' ), 10 );
		var suffix = m[ 2 ] || '';
		var start = null;
		var dur = 1400;
		function step( ts ) {
			if ( ! start ) {
				start = ts;
			}
			var p = Math.min( ( ts - start ) / dur, 1 );
			var eased = 1 - Math.pow( 1 - p, 3 );
			el.textContent = Math.floor( eased * target ).toLocaleString() + suffix;
			if ( p < 1 ) {
				requestAnimationFrame( step );
			} else {
				el.textContent = target.toLocaleString() + suffix;
			}
		}
		requestAnimationFrame( step );
	}
	var nums = document.querySelectorAll( '[data-count]' );
	if ( 'IntersectionObserver' in window && nums.length ) {
		var io2 = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( e ) {
					if ( e.isIntersecting ) {
						animateCount( e.target );
						io2.unobserve( e.target );
					}
				} );
			},
			{ threshold: 0.6 }
		);
		nums.forEach( function ( el ) {
			el.setAttribute( 'data-val', el.textContent );
			io2.observe( el );
		} );
	}
} )();
