// Prompts that jog the memory about accomplishments people forget to log.
// Used for reminder notifications (title + body) and the "Need an idea?" card
// on the Log tab (question).

export interface LogPrompt {
  /** Notification title. */
  title: string;
  /** Notification body. */
  body: string;
  /** One-line question for the in-app card. */
  question: string;
}

export const LOG_PROMPTS: LogPrompt[] = [
  {
    title: 'Finish a course or certification?',
    body: 'CDCs, a new qualification, a college class, a certification. Log it with the date and the result.',
    question: 'Finish a course, CDCs, or a certification lately?',
  },
  {
    title: 'Any volunteer hours?',
    body: 'Base events, community service, booster clubs, mentoring. Log the hours and who it helped.',
    question: 'Put in any volunteer hours?',
  },
  {
    title: 'Pick up an additional duty?',
    body: 'Safety rep, unit deployment manager, fitness leader, a booster club role. Log what you took on and what changed.',
    question: 'Take on an additional duty?',
  },
  {
    title: 'Log it while you remember',
    body: 'What did you get done lately? Thirty seconds now saves you at EPB time.',
    question: 'What did you get done this week?',
  },
  {
    title: 'Train anyone lately?',
    body: 'Upgrade training, a new Airman, a briefing you gave. Log how many people and what they can do now.',
    question: 'Train or mentor anyone?',
  },
  {
    title: 'Inspections or exercises?',
    body: 'An inspection, exercise, or evaluation you helped pass. Log the rating or the findings you fixed.',
    question: 'Help pass an inspection or exercise?',
  },
  {
    title: 'Any recognition?',
    body: 'An award, a coin, a shout-out from leadership. Log what it was for.',
    question: 'Get an award, a coin, or a shout-out?',
  },
  {
    title: 'Fix something that wasted time?',
    body: 'A better process, a fixed problem, money or hours saved. Log the before and after.',
    question: 'Fix a process, or save time or money?',
  },
  {
    title: 'Anything worth an EPB statement?',
    body: 'A task you led, a problem you fixed, a number you moved. Add it to your log.',
    question: 'Lead a task or move a number?',
  },
];

/** Whole days since 1 Jan 1970 for the date's local calendar day. */
export function localDayNumber(date: Date): number {
  return Math.round(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / (24 * 60 * 60 * 1000)
  );
}

/** The prompt for a given day, changing once per `everyDays` days. */
export function promptForDay(date: Date, everyDays = 1): LogPrompt {
  const slot = Math.floor(localDayNumber(date) / everyDays);
  return LOG_PROMPTS[slot % LOG_PROMPTS.length];
}
