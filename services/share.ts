// Turns the log and the EPB blocks into plain text for the system share sheet,
// so an Airman can send them to a supervisor, email them to themselves, or
// paste them anywhere. Nothing leaves the device unless the user picks a
// destination.

import { Alert, Share } from 'react-native';
import { LogEntry, MPABlock } from '../types';
import { MPA_DEFINITIONS, MPA_CHAR_LIMIT } from '../constants/mpa';
import { APP_SHARE_URL } from '../constants/links';

const FOOTER = `Made with BriefBuilder: ${APP_SHARE_URL}`;

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatEntry(entry: LogEntry): string {
  const lines: string[] = [];
  const date = formatDate(entry.eventDate ?? entry.createdAt);
  const area = MPA_DEFINITIONS[entry.mpa].label;
  lines.push(date ? `${date} · ${area}` : area);

  if (entry.inputMode === 'freeform') {
    if (entry.rawText?.trim()) lines.push(entry.rawText.trim());
  } else {
    if (entry.action?.trim()) lines.push(entry.action.trim());
    if (entry.outcome?.trim()) lines.push(`Result: ${entry.outcome.trim()}`);
    if (entry.metrics?.trim()) lines.push(`Numbers: ${entry.metrics.trim()}`);
    if (entry.context?.trim()) lines.push(`Context: ${entry.context.trim()}`);
  }

  if (entry.selectedStatement?.trim()) {
    lines.push(`Statement: ${entry.selectedStatement.trim()}`);
  }
  return lines.join('\n');
}

/** The whole log, newest first, as plain text. */
export function formatLog(entries: LogEntry[]): string {
  const sorted = [...entries].sort(
    (a, b) =>
      new Date(b.eventDate ?? b.createdAt).getTime() -
      new Date(a.eventDate ?? a.createdAt).getTime()
  );
  const count = sorted.length === 1 ? '1 entry' : `${sorted.length} entries`;
  return [`My accomplishment log (${count})`, ...sorted.map(formatEntry), FOOTER].join('\n\n');
}

/** All four MPA blocks with their statements, as plain text. */
export function formatEPB(blocks: MPABlock[]): string {
  const sections = blocks.map((block) => {
    const def = MPA_DEFINITIONS[block.mpa];
    const heading = `MPA ${def.blockNumber}: ${def.label} (${block.characterCount}/${MPA_CHAR_LIMIT})`;
    const body =
      block.statements.length > 0 ? block.statements.join(' ') : '(No statements yet)';
    return `${heading}\n${body}`;
  });
  return ['My EPB statements', ...sections, FOOTER].join('\n\n');
}

/** Opens the share sheet. Never throws. */
export async function shareText(message: string, title: string): Promise<void> {
  try {
    await Share.share({ message, title });
  } catch (err) {
    console.warn('Could not share', err);
    Alert.alert('Could not share', 'Please try again.');
  }
}
