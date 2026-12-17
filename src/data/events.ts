/*
  Calendar events. To add an event, add one object to the list below and
  open a pull request. The calendar page and the "download" (.ics) button
  both read from this list.

    date:        'YYYY-MM-DD'   (required)
    title:       short name shown on the calendar (required)
    time:        e.g. '6:00 PM' (optional; without it the event is all-day)
    endTime:     e.g. '7:30 PM' (optional; shown as '6:00 PM – 7:30 PM')
    location:    shown on hover and included in the .ics file (optional)
    description: included in the .ics file (optional)

  Example:
    { date: '2027-01-21', title: 'General Body Meeting', time: '6:00 PM', location: 'Room 123' },
*/

export interface CalendarEvent {
  date: string;
  title: string;
  time?: string;
  endTime?: string;
  location?: string;
  description?: string;
}

export const events: CalendarEvent[] = [
  {
    date: '2025-11-20',
    title: 'Kickoff Event: Government, Industry, & Academia Panel',
    time: '5:30 PM',
    location: 'WERT 370',
    description:
      'Join us for the NSC Kickoff Event! Learn about NSC, engage in a guided panel with professionals from government, industry, and academia, and enjoy food and networking in the lobby. Paneled by Walter Adams, Zachary Kaufman, James Mott, CAPT John D. LeVoy, Dr. Kyle Hartig, and Richard Vigeant',
  },
  {
    date: '2025-12-03',
    title: 'Chair Applications Close',
    description: 'Applications close December 3rd at 11:59 PM.',
  },
  {
    date: '2026-01-29',
    title: 'GBM #1 and Game Night',
    time: '5:30 PM',
    endTime: '7:30 PM',
    location: 'WERT 360',
  },
  {
    date: '2026-02-12',
    title: 'How Intelligence Drives National Security Decisions',
    time: '6:00 PM',
    endTime: '7:00 PM',
    location: 'WERT 360',
    description: 'Lead by guest speaker R. Lee Dale, pizza included',
  },
  {
    date: '2026-03-04',
    title: 'Cyber Informed Engineering Workshop',
    time: '6:00 PM',
    location: 'WERT 360',
    description: 'Combined workshop with NSC, FES, UF IISE, UF IEEE, and IGNITE, prizes included',
  },
  {
    date: '2026-03-09',
    title: 'Networking Event',
    time: '6:15 PM',
    location: 'MALA 3120, Spark Studio',
    description:
      'Join us for networking with Common Mission Project and BMNT, organizations accelerating innovation across national security and government industries. Connect with professionals at the intersection of defense and entrepreneurship. Combined event with NSC and IGNITE. Attire: Business casual to business professional',
  },
  {
    date: '2026-04-13',
    title: 'Speaker Panel',
    time: '7:00 PM',
    endTime: '8:30 PM',
    location: 'RHN 125',
    description:
      'A faculty panel on current events in Iran, covering recent conflict and shifting geopolitical dynamics. Hear expert perspectives on what’s happening now and what it means. Paneled by Benjamin Smith, Stephen Buono, and Kyle Hartig.',
  },
  {
    date: '2026-04-18',
    title: 'Crisis Simulation Challenge',
    time: '4:00 PM',
    endTime: '7:00 PM',
    location: 'WERT 360',
    description:
      'Join the National Security Club and Model UN for a fast-paced crisis simulation where teams respond to evolving global scenarios in real time. Make decisions under pressure and compete for prizes. Food provided.',
  },
  {
    date: '2026-08-25',
    title: 'Kickoff Event',
    time: '6:00 PM',
    endTime: '8:00 PM',
    location: 'WERT 360',
    description:
      'Join us as we kickoff the semester with an introduction to the club, followed by a panel, food, and networking! Paneled by Dr. Ben Amaba, John Mulligan, and Dr. Zachary Kaufman.',
  },
  {
    date: '2026-09-02',
    title: 'Social!',
    time: '6:00 PM',
    location: 'MALA 3120',
    description: 'Come hang out with NSC. Pizza, dessert, games, and good vibes!',
  },
  {
    date: '2026-09-23',
    title: 'Careers in National Security',
    time: '6:00 PM',
    endTime: '7:30 PM',
    location: 'WERT 360',
    description:
      'Speak with professionals from the applied research for national security (ARNS) lab in Jacksonville, FL, Marie Kane and Lee Dale.',
  },
  {
    date: '2026-10-05',
    title: 'Info Session & Internship Opportunities',
    time: '6:00 PM',
    location: 'RHN 125',
    description:
      'Covering careers in international relations, experiences in the field, and student involvement guest speaker Jennifer Alexander will be presenting and engaging with students.',
  },
  {
    date: '2026-10-26',
    title: 'Speaker Event: The Strategy Behind the New Space Race',
    time: '6:30 PM',
    endTime: '8:00 PM',
    location: 'RHN 125',
    description: 'Join us for an insightful conversation by guest speaker Stephen Buono on the future of space.',
  },
  {
    date: '2026-11-10',
    title: 'Mission Critical',
    time: '6:00 PM',
    endTime: '8:00 PM',
    location: 'WERT 360',
    description:
      'Put your critical thinking and problem-solving skills to the test in a real-world security scenario for an interdisciplinary national security challenge. Open to all majors, no experience required.',
  },
  {
    date: '2026-11-11',
    title: 'Veteran’s Day Picnic',
    time: '12:00 PM',
    endTime: '3:30 PM',
    location: 'Lake Wauburg North Shore, 133 Regatta Dr (Cypress Lodge)',
    description:
      'Join the National Security Club and Florida Engineering Society for a Veteran’s Day picnic by the lake! Come for the food, stay for the fun.',
  },
  {
    date: '2026-11-30',
    title: 'Chair Applications Close',
    description: 'Applications Close on November 30th at 11:59 PM',
  },
  {
    date: '2026-12-03',
    title: 'Cookie Decorating Social',
    time: '5:00 PM',
    endTime: '7:00 PM',
    location: 'WERT 360',
    description: 'Join NSC for this social event! We will be decorating festive cookies!',
  },
  {
    date: '2026-12-09',
    title: 'Speaker Event',
    time: '5:30 PM',
    location: 'MALA 7200',
    description:
      'join us to discuss the Intelligence Advanced Research Projects Activity in depth. Speaker Russel Miller will be joining us and sharing his experiences and insights.',
  },
];
