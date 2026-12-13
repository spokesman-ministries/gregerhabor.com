/**
 * Prof. Gregory E. Erhabor — Academic Portfolio
 * Contact form: client-side validation + inline feedback.
 *
 * The old WordPress handler is gone, so the form now posts to whatever URL you
 * put in the form's  data-endpoint  attribute (Formspree, Netlify Forms,
 * Getform, your own API...). Until one is set, the form validates and then
 * tells the visitor it isn't connected yet.
 */
( function () {
	'use strict';

	var form = document.getElementById( 'greContactForm' );
	if ( ! form ) {
		return;
	}
	var note = document.getElementById( 'greContactNote' );
	var btn = form.querySelector( 'button[type="submit"]' );
	var i18n = {
		required: 'Please fill in your name, email and message.',
		email: 'Please enter a valid email address.',
		sending: 'Sending\u2026',
		success: 'Thank you \u2014 your message has been sent.',
		error: 'Sorry, something went wrong. Please try again.',
		notConnected: 'The contact form is not connected yet.'
	};

	function setNote( message, state ) {
		if ( ! note ) {
			return;
		}
		note.textContent = message;
		if ( state ) {
			note.setAttribute( 'data-state', state );
		} else {
			note.removeAttribute( 'data-state' );
		}
	}

	form.addEventListener( 'submit', function ( e ) {
		e.preventDefault();

		var name = ( form.first_name.value || '' ).trim();
		var email = ( form.email.value || '' ).trim();
		var message = ( form.message.value || '' ).trim();

		if ( ! name || ! email || ! message ) {
			setNote( i18n.required, 'error' );
			return;
		}
		if ( ! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test( email ) ) {
			setNote( i18n.email, 'error' );
			return;
		}

		var endpoint = form.getAttribute( 'data-endpoint' );
		if ( ! endpoint ) {
			setNote( i18n.notConnected, 'error' );
			return;
		}

		var data = new FormData();
		data.append( 'first_name', name );
		data.append( 'email', email );
		data.append( 'subject', ( form.subject.value || '' ).trim() );
		data.append( 'message', message );

		if ( btn ) {
			btn.disabled = true;
		}
		setNote( i18n.sending, '' );

		fetch( endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } } )
			.then( function ( r ) {
				if ( ! r.ok ) {
					throw new Error( 'bad response' );
				}
				setNote( i18n.success, 'success' );
				form.reset();
			} )
			.catch( function () {
				setNote( i18n.error, 'error' );
			} )
			.finally( function () {
				if ( btn ) {
					btn.disabled = false;
				}
			} );
	} );
} )();
