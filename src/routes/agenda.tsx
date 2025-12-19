import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect, useCallback } from 'react';
import {
  FileText,
  Calendar,
  Download,
  Clock,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Lock,
  LogOut,
  Plus,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { LoginModal } from '../components/LoginModal';
import { UploadModal } from '../components/UploadModal';
import { getDocuments, AgendaDocument } from '../lib/storage';
import {
  fetchUpcomingMeetings,
  formatEventTime,
  type CalendarEvent,
} from '../services/googleCalendar';

export const Route = createFileRoute('/agenda')({
  component: AgendaPage,
});

function getMeetingType(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('council')) return 'Council Meeting';
  if (lower.includes('commission')) return 'Commission Meeting';
  if (lower.includes('board')) return 'Board Meeting';
  return 'Meeting';
}

const ITEMS_PER_PAGE = 5;

function AgendaPage() {
  const { isAuthenticated, logout } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [documents, setDocuments] = useState<AgendaDocument[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [upcomingMeetings, setUpcomingMeetings] = useState<CalendarEvent[]>([]);
  const [meetingsLoading, setMeetingsLoading] = useState(true);

  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);
  const paginatedDocs = documents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const loadDocuments = useCallback(() => {
    setDocuments(getDocuments());
  }, []);

  const loadMeetings = useCallback(async () => {
    setMeetingsLoading(true);
    try {
      const meetings = await fetchUpcomingMeetings(5);
      setUpcomingMeetings(meetings);
    } catch (err) {
      console.error('Failed to load meetings:', err);
    } finally {
      setMeetingsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
    loadMeetings();
  }, [loadDocuments, loadMeetings]);

  const handleUploadSuccess = () => {
    setCurrentPage(1);
    loadDocuments();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div>
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-950 via-wolves-900 to-dark-900" />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-wolves-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-800/50 border border-wolves-700/50 rounded-full text-wolves-300 text-sm font-medium mb-6 backdrop-blur-sm">
                <FileText className="w-4 h-4" />
                Public Records
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Agenda Center
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                Access meeting agendas, minutes, and public documents. Stay informed about city
                decisions and upcoming meetings.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gold-500 hover:bg-gold-600 text-wolves-900 rounded-xl font-semibold transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Upload
                  </button>
                  <button
                    onClick={logout}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-wolves-700 hover:bg-wolves-600 text-white rounded-xl font-semibold transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-wolves-700 hover:bg-wolves-600 text-white rounded-xl font-semibold transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  Admin Login
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-wolves-500 to-wolves-600 rounded-2xl shadow-lg shadow-wolves-500/25">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-dark-900">Upcoming Meetings</h2>
              <p className="text-dark-500">Scheduled government meetings</p>
            </div>
          </div>

          {meetingsLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-wolves-500 animate-spin" />
            </div>
          ) : upcomingMeetings.length === 0 ? (
            <div className="card-elevated p-12 text-center">
              <Calendar className="w-12 h-12 text-dark-300 mx-auto mb-4" />
              <p className="text-dark-500 font-medium">No upcoming meetings scheduled</p>
            </div>
          ) : (
            <div className="grid gap-5">
              {upcomingMeetings.map((meeting) => {
                const meetingType = getMeetingType(meeting.title);
                const isCouncil = meetingType === 'Council Meeting';
                return (
                  <div
                    key={meeting.id}
                    className="card-elevated p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-wolves-200 border-2 border-transparent transition-all"
                  >
                    <div className="flex items-start gap-5">
                      <div className="hidden sm:flex flex-col items-center justify-center w-16 h-16 bg-wolves-100 rounded-2xl text-wolves-700">
                        <span className="text-2xl font-black">{meeting.start.getDate()}</span>
                        <span className="text-xs font-semibold uppercase">
                          {meeting.start.toLocaleDateString('en-US', { month: 'short' })}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                              isCouncil
                                ? 'bg-wolves-100 text-wolves-700'
                                : 'bg-gold-100 text-gold-700'
                            }`}
                          >
                            {meetingType}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-dark-900 mb-3">{meeting.title}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-dark-500">
                          <span className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-wolves-500" />
                            {formatEventTime(meeting)}
                          </span>
                          {meeting.location && (
                            <span className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-wolves-500" />
                              {meeting.location}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button className="btn-wolves whitespace-nowrap group-hover:shadow-glow transition-shadow">
                      View Agenda
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-dark-700 to-dark-800 rounded-2xl shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-dark-900">Past Meeting Minutes</h2>
              <p className="text-dark-500">Download archived documents</p>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-dark-100">
                    <th className="px-6 py-4 text-left text-sm font-bold text-dark-700 uppercase tracking-wider">
                      Document
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-dark-700 uppercase tracking-wider hidden md:table-cell">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-dark-700 uppercase tracking-wider hidden md:table-cell">
                      Type
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-dark-700 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-100">
                  {paginatedDocs.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-dark-500">
                        No documents found
                      </td>
                    </tr>
                  ) : (
                    paginatedDocs.map((doc) => (
                      <tr key={doc.id} className="hover:bg-wolves-50 transition-colors group">
                        <td className="px-6 py-5">
                          <span className="font-semibold text-dark-900 group-hover:text-wolves-700 transition-colors">
                            {doc.name}
                          </span>
                          <span className="block md:hidden text-sm text-dark-500 mt-1">
                            {formatDate(doc.date)}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-dark-600 hidden md:table-cell">
                          {formatDate(doc.date)}
                        </td>
                        <td className="px-6 py-5 hidden md:table-cell">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-dark-200 text-dark-700">
                            {doc.type}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button className="inline-flex items-center gap-2 text-wolves-600 hover:text-wolves-700 font-semibold text-sm group-hover:gap-3 transition-all">
                            <Download className="w-4 h-4" />
                            <span className="hidden sm:inline">Download</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl font-semibold text-dark-600 hover:bg-dark-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl font-semibold transition-colors ${
                      currentPage === page
                        ? 'bg-wolves-600 text-white'
                        : 'text-dark-600 hover:bg-dark-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl font-semibold text-dark-600 hover:bg-dark-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-gradient-to-br from-wolves-100 to-gold-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-elevated p-10 md:p-14 text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center w-16 h-16 bg-wolves-100 rounded-2xl mx-auto mb-6">
              <FileText className="w-8 h-8 text-wolves-600" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-900 mb-4">
              Public Meeting Notice
            </h2>
            <p className="text-dark-600 text-lg mb-6 leading-relaxed">
              All City Council and Commission meetings are open to the public. Residents are
              encouraged to attend and participate in local government proceedings.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-100 text-gold-800 rounded-full text-sm font-semibold">
              <Clock className="w-4 h-4" />
              Agendas posted 24+ hours in advance per Oklahoma Open Meeting Act
            </div>
          </div>
        </div>
      </section>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onSuccess={handleUploadSuccess}
      />
    </div>
  );
}
