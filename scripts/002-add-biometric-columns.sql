-- Add columns for biometric analysis results
ALTER TABLE stress_results
ADD COLUMN IF NOT EXISTS face_analysis JSONB,
ADD COLUMN IF NOT EXISTS voice_analysis JSONB;

-- Add comment for documentation
COMMENT ON COLUMN stress_results.face_analysis IS 'Stores facial expression analysis results including stress indicators and emotions';
COMMENT ON COLUMN stress_results.voice_analysis IS 'Stores voice analysis results including voice metrics and stress indicators';
