/*
  # Create Agenda Documents Table

  1. New Tables
    - `agenda_documents`
      - `id` (uuid, primary key)
      - `name` (text, document display name)
      - `type` (text, document type: Minutes, Agenda, Resolution, etc.)
      - `date` (date, meeting date)
      - `file_url` (text, URL to the PDF file)
      - `file_name` (text, original file name)
      - `created_at` (timestamptz, creation timestamp)
      - `updated_at` (timestamptz, last update timestamp)

  2. Security
    - Enable RLS on `agenda_documents` table
    - Add policy for public read access (public documents)
    - Admin write access will be handled via service role key
*/

CREATE TABLE IF NOT EXISTS agenda_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL DEFAULT 'Minutes',
  date date NOT NULL DEFAULT CURRENT_DATE,
  file_url text,
  file_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE agenda_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view agenda documents"
  ON agenda_documents
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_agenda_documents_date ON agenda_documents(date DESC);
CREATE INDEX IF NOT EXISTS idx_agenda_documents_type ON agenda_documents(type);