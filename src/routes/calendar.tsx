import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect, useCallback } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Sparkles,
  Loader2,
  AlertCircle,
  RefreshCw,
  X,
  FileText,
} from 'lucide-react';
import {
  fetchCalendarEvents,
  getMonthDateRange,
  formatEventTime,
  getEventDateString,
  type CalendarEvent,
} from '../services/googleCalendar';

export const Route = createFileRoute('/calendar')({
  component: CalendarPage,
});

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getEventColor(event: CalendarEvent): 'wolves' | 'gold' {
  const title = event.title.toLowerCase();
  if (
    title.includes('council') ||
    title.includes('commission') ||
    title.includes('board') ||
    title.includes('meeting')
  ) {
    return 'wolves';
  }
  return 'gold';
}

interface SelectedDay {
  day: number;
  events: CalendarEvent[];
}

function CalendarPage() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<SelectedDay | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { start, end } = getMonthDateRange(year, month);
      const fetchedEvents = await fetchCalendarEvents(start, end);
      setEvents(fetchedEvents);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter((e) => getEventDateString(e) === dateStr);
  };

  const handleDayClick = (day: number) => {
    const dayEvents = getEventsForDate(day);
    setSelectedDay({ day, events: dayEvents });
  };

  const closeModal = () => {
    setSelectedDay(null);
  };

  const formatSelectedDate = () => {
    if (!selectedDay) return '';
    const date = new Date(year, month, selectedDay.day);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const upcomingEvents = events
    .filter((e) => e.start >= new Date())
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(0, 5);

  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  return (
    <div>
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-950 via-wolves-900 to-dark-900" />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-800/50 border border-wolves-700/50 rounded-full text-wolves-300 text-sm font-medium mb-6 backdrop-blur-sm">
              <CalendarIcon className="w-4 h-4" />
              Events & Meetings
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              City Calendar
            </h1>
            <p className="text-xl text-dark-300 leading-relaxed">
              Stay up-to-date with community events, city meetings, and important dates.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="card-elevated overflow-hidden">
                <div className="bg-gradient-to-r from-wolves-600 to-wolves-700 text-white p-4 md:p-5 flex items-center justify-between">
                  <button
                    onClick={prevMonth}
                    className="p-1.5 md:p-2.5 hover:bg-white/10 rounded-xl transition-colors"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-2 md:gap-3">
                    <h2 className="text-lg md:text-xl font-bold">
                      {MONTHS[month]} {year}
                    </h2>
                    <button
                      onClick={goToToday}
                      className="text-xs px-2 md:px-3 py-1 md:py-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors font-medium"
                    >
                      Today
                    </button>
                  </div>
                  <button
                    onClick={nextMonth}
                    className="p-1.5 md:p-2.5 hover:bg-white/10 rounded-xl transition-colors"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-3 md:p-5">
                  {error && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3 text-red-700">
                        <AlertCircle className="w-5 h-5" />
                        <span className="font-medium">{error}</span>
                      </div>
                      <button
                        onClick={loadEvents}
                        className="flex items-center gap-2 px-3 py-1.5 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 font-medium text-sm transition-colors"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Retry
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-7 gap-1 mb-2 md:mb-3">
                    {DAYS.map((day) => (
                      <div
                        key={day}
                        className="text-center text-xs md:text-sm font-bold text-dark-400 py-2 uppercase tracking-wider"
                      >
                        {day.slice(0, 3)}
                      </div>
                    ))}
                  </div>

                  {loading ? (
                    <div className="flex items-center justify-center py-20">
                      <Loader2 className="w-8 h-8 text-wolves-500 animate-spin" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-7 gap-1 md:gap-1.5">
                      {calendarDays.map((day, index) => {
                        const dayEvents = day ? getEventsForDate(day) : [];
                        const todayHighlight = day && isToday(day);

                        return (
                          <div
                            key={index}
                            onClick={() => day && handleDayClick(day)}
                            className={`min-h-[70px] md:min-h-[110px] p-1 md:p-2 rounded-lg md:rounded-xl ${day
                              ? 'bg-white border-2 border-dark-100 hover:border-wolves-300 hover:shadow-md transition-all cursor-pointer'
                              : ''
                              }`}
                          >
                            {day && (
                              <>
                                <span
                                  className={`inline-flex items-center justify-center w-6 h-6 md:w-8 md:h-8 text-xs md:text-sm font-bold rounded-lg ${todayHighlight
                                    ? 'bg-wolves-600 text-white'
                                    : 'text-dark-700'
                                    }`}
                                >
                                  {day}
                                </span>

                                {/* Mobile View: Dots */}
                                <div className="md:hidden flex flex-wrap gap-1 mt-1 justify-center content-start px-0.5">
                                  {dayEvents.map((event) => {
                                    const color = getEventColor(event);
                                    return (
                                      <div
                                        key={event.id}
                                        className={`w-1.5 h-1.5 rounded-full ${color === 'wolves' ? 'bg-wolves-500' : 'bg-gold-500'}`}
                                      />
                                    );
                                  })}
                                </div>

                                {/* Desktop View: Text Pills */}
                                <div className="hidden md:block mt-1.5 space-y-1">
                                  {dayEvents.slice(0, 2).map((event) => {
                                    const color = getEventColor(event);
                                    return (
                                      <div
                                        key={event.id}
                                        className={`text-xs px-2 py-1 rounded-lg truncate font-medium ${color === 'wolves'
                                          ? 'bg-wolves-100 text-wolves-700'
                                          : 'bg-gold-100 text-gold-700'
                                          }`}
                                        title={event.title}
                                      >
                                        {event.title}
                                      </div>
                                    );
                                  })}
                                  {dayEvents.length > 2 && (
                                    <div className="text-xs text-dark-400 font-medium pl-1">
                                      +{dayEvents.length - 2} more
                                    </div>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-elevated p-4 md:p-6">
                <h3 className="text-lg font-bold text-dark-900 mb-5 flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 bg-wolves-100 rounded-lg">
                    <CalendarIcon className="w-4 h-4 text-wolves-600" />
                  </div>
                  Upcoming Events
                </h3>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 text-wolves-500 animate-spin" />
                  </div>
                ) : upcomingEvents.length === 0 ? (
                  <p className="text-dark-500 text-center py-8">
                    No upcoming events this month
                  </p>
                ) : (
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => {
                      const color = getEventColor(event);
                      return (
                        <div
                          key={event.id}
                          className={`border-l-4 pl-4 py-3 hover:bg-dark-50 -mx-2 px-4 rounded-r-lg transition-colors ${color === 'wolves' ? 'border-wolves-500' : 'border-gold-500'
                            }`}
                        >
                          <h4 className="font-semibold text-dark-900">{event.title}</h4>
                          <div className="mt-2 space-y-1.5 text-sm text-dark-500">
                            <p className="flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-dark-400" />
                              {event.start.toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </p>
                            <p className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-dark-400" />
                              {formatEventTime(event)}
                            </p>
                            {event.location && (
                              <p className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-dark-400" />
                                {event.location}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="card-elevated p-4 md:p-6">
                <h3 className="text-lg font-bold text-dark-900 mb-5 flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 bg-gold-100 rounded-lg">
                    <Sparkles className="w-4 h-4 text-gold-600" />
                  </div>
                  Event Categories
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-wolves-50 rounded-xl">
                    <div className="w-4 h-4 rounded-full bg-wolves-500" />
                    <span className="text-dark-700 font-medium">Government Meetings</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gold-50 rounded-xl">
                    <div className="w-4 h-4 rounded-full bg-gold-500" />
                    <span className="text-dark-700 font-medium">Community Events</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedDay && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-wolves-600 to-wolves-700 text-white p-4 md:p-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">{formatSelectedDate()}</h2>
                <p className="text-wolves-200 text-sm mt-1">
                  {selectedDay.events.length} event{selectedDay.events.length !== 1 ? 's' : ''}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 md:p-5 overflow-y-auto max-h-[60vh]">
              {selectedDay.events.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-dark-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CalendarIcon className="w-8 h-8 text-dark-400" />
                  </div>
                  <p className="text-dark-500 font-medium">No events scheduled</p>
                  <p className="text-dark-400 text-sm mt-1">This day is free!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedDay.events.map((event) => {
                    const color = getEventColor(event);
                    return (
                      <div
                        key={event.id}
                        className={`border-l-4 rounded-xl bg-dark-50 p-4 ${color === 'wolves' ? 'border-wolves-500' : 'border-gold-500'
                          }`}
                      >
                        <h3 className="font-bold text-dark-900 text-lg">{event.title}</h3>

                        <div className="mt-3 space-y-2">
                          <div className="flex items-center gap-3 text-dark-600">
                            <Clock className="w-4 h-4 text-dark-400 flex-shrink-0" />
                            <span>{formatEventTime(event)}</span>
                          </div>

                          {event.location && (
                            <div className="flex items-center gap-3 text-dark-600">
                              <MapPin className="w-4 h-4 text-dark-400 flex-shrink-0" />
                              <span>{event.location}</span>
                            </div>
                          )}

                          {event.description && (
                            <div className="flex items-start gap-3 text-dark-600 mt-3 pt-3 border-t border-dark-200">
                              <FileText className="w-4 h-4 text-dark-400 flex-shrink-0 mt-0.5" />
                              <p className="text-sm leading-relaxed whitespace-pre-wrap">{event.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
