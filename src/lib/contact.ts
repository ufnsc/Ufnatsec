export const CLUB_EMAIL = 'ufnationalsecurityclub@gmail.com';

// Opens a new Gmail message addressed to the club. A plain mailto: link does nothing
// on computers with no mail app set up, so this works from any browser instead.
export const CLUB_EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CLUB_EMAIL)}`;
