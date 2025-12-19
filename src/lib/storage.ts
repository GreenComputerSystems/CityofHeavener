export interface AgendaDocument {
  id: string;
  name: string;
  type: string;
  date: string;
  file_name: string | null;
  created_at: string;
}

const STORAGE_KEY = 'agenda_documents';

const defaultDocuments: AgendaDocument[] = [
  { id: '1', name: 'City Council Meeting - December 2024', type: 'Minutes', date: '2024-12-10', file_name: null, created_at: '2024-12-10T00:00:00Z' },
  { id: '2', name: 'City Council Meeting - November 2024', type: 'Minutes', date: '2024-11-12', file_name: null, created_at: '2024-11-12T00:00:00Z' },
  { id: '3', name: 'Planning Commission - November 2024', type: 'Minutes', date: '2024-11-05', file_name: null, created_at: '2024-11-05T00:00:00Z' },
  { id: '4', name: 'City Council Meeting - October 2024', type: 'Minutes', date: '2024-10-08', file_name: null, created_at: '2024-10-08T00:00:00Z' },
  { id: '5', name: 'Planning Commission - October 2024', type: 'Minutes', date: '2024-10-01', file_name: null, created_at: '2024-10-01T00:00:00Z' },
  { id: '6', name: 'City Council Meeting - September 2024', type: 'Minutes', date: '2024-09-10', file_name: null, created_at: '2024-09-10T00:00:00Z' },
  { id: '7', name: 'Budget Hearing - September 2024', type: 'Agenda', date: '2024-09-05', file_name: null, created_at: '2024-09-05T00:00:00Z' },
  { id: '8', name: 'City Council Meeting - August 2024', type: 'Minutes', date: '2024-08-13', file_name: null, created_at: '2024-08-13T00:00:00Z' },
  { id: '9', name: 'Planning Commission - August 2024', type: 'Minutes', date: '2024-08-06', file_name: null, created_at: '2024-08-06T00:00:00Z' },
  { id: '10', name: 'City Council Meeting - July 2024', type: 'Minutes', date: '2024-07-09', file_name: null, created_at: '2024-07-09T00:00:00Z' },
  { id: '11', name: 'Independence Day Planning - July 2024', type: 'Agenda', date: '2024-07-01', file_name: null, created_at: '2024-07-01T00:00:00Z' },
  { id: '12', name: 'City Council Meeting - June 2024', type: 'Minutes', date: '2024-06-11', file_name: null, created_at: '2024-06-11T00:00:00Z' },
];

function initStorage(): AgendaDocument[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDocuments));
    return defaultDocuments;
  }
  return JSON.parse(stored);
}

export function getDocuments(): AgendaDocument[] {
  const docs = initStorage();
  return docs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function addDocument(doc: Omit<AgendaDocument, 'id' | 'created_at'>): AgendaDocument {
  const docs = initStorage();
  const newDoc: AgendaDocument = {
    ...doc,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  docs.push(newDoc);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  return newDoc;
}

export function deleteDocument(id: string): void {
  const docs = initStorage();
  const filtered = docs.filter((d) => d.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
