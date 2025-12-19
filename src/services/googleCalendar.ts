const CALENDAR_ID = '42b3bce8172985852eaf145e4b774bc1be9dcb571645fba6cada1eae008e0653@group.calendar.google.com';
const API_KEY = 'AIzaSyANtDhlidMkvbKlfxGd8R1gbxIhsxhZZMM';

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
  location: string;
  isAllDay: boolean;
}

interface GoogleCalendarEvent {
  id: string;
  summary?: string;
  description?: string;
  location?: string;
  start: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  end: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
}

interface GoogleCalendarResponse {
  items: GoogleCalendarEvent[];
  nextPageToken?: string;
}

function parseGoogleEvent(event: GoogleCalendarEvent): CalendarEvent {
  const isAllDay = !event.start.dateTime;
  const startStr = event.start.dateTime || event.start.date || '';
  const endStr = event.end.dateTime || event.end.date || '';

  return {
    id: event.id,
    title: event.summary || 'Untitled Event',
    description: event.description || '',
    start: new Date(startStr),
    end: new Date(endStr),
    location: event.location || '',
    isAllDay,
  };
}

export async function fetchCalendarEvents(
  startDate: Date,
  endDate: Date
): Promise<CalendarEvent[]> {
  const timeMin = startDate.toISOString();
  const timeMax = endDate.toISOString();

  const url = new URL(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events`
  );
  url.searchParams.set('key', API_KEY);
  url.searchParams.set('timeMin', timeMin);
  url.searchParams.set('timeMax', timeMax);
  url.searchParams.set('singleEvents', 'true');
  url.searchParams.set('orderBy', 'startTime');
  url.searchParams.set('maxResults', '100');

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Failed to fetch calendar events: ${response.status}`);
  }

  const data: GoogleCalendarResponse = await response.json();

  return (data.items || []).map(parseGoogleEvent);
}

export function getMonthDateRange(year: number, month: number): { start: Date; end: Date } {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0, 23, 59, 59);
  return { start, end };
}

export function formatEventTime(event: CalendarEvent): string {
  if (event.isAllDay) {
    return 'All Day';
  }
  return event.start.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function getEventDateString(event: CalendarEvent): string {
  const year = event.start.getFullYear();
  const month = String(event.start.getMonth() + 1).padStart(2, '0');
  const day = String(event.start.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isMeetingEvent(event: CalendarEvent): boolean {
  const title = event.title.toLowerCase();
  return (
    title.includes('council') ||
    title.includes('commission') ||
    title.includes('board') ||
    title.includes('meeting')
  );
}

export async function fetchUpcomingMeetings(limit: number = 5): Promise<CalendarEvent[]> {
  const now = new Date();
  const threeMonthsLater = new Date(now.getFullYear(), now.getMonth() + 3, now.getDate());

  const events = await fetchCalendarEvents(now, threeMonthsLater);

  return events
    .filter(isMeetingEvent)
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(0, limit);
}
