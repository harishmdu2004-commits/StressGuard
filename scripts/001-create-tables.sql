-- Create stress_results table to store user stress assessments
CREATE TABLE IF NOT EXISTS stress_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  questionnaire_score INTEGER,
  stress_level TEXT CHECK (stress_level IN ('low', 'medium', 'high')),
  stress_percentage INTEGER CHECK (stress_percentage >= 0 AND stress_percentage <= 100),
  questionnaire_data JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE stress_results ENABLE ROW LEVEL SECURITY;

-- RLS Policies for stress_results
CREATE POLICY "Users can view their own stress results" 
  ON stress_results FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own stress results" 
  ON stress_results FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own stress results" 
  ON stress_results FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own stress results" 
  ON stress_results FOR DELETE 
  USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX idx_stress_results_user_id ON stress_results(user_id);
CREATE INDEX idx_stress_results_created_at ON stress_results(created_at DESC);
