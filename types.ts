
export type UserPersona = 'Clinician' | 'PatientFamily';

export interface LongitudinalEvent {
  date: string;
  event: string;
  type: 'Medication' | 'Lab' | 'Symptom' | 'Comorbidity';
}

export interface RiskHypothesis {
  hypothesis: string;
  drivers: string;
  probability: number; // 0-100
  notes: string;
}

export interface MultimodalRecord {
  type: 'Imaging' | 'Lab' | 'EHR' | 'Genomic';
  content: string;
  sourceDate: string;
}

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  sex: 'Male' | 'Female' | 'Other';
  livingSituation: string;
  comorbidities: string[];
  functionalStatus: string;
  socialContext: string;
  lastScanned?: string;
  longitudinalTimeline: LongitudinalEvent[];
}

export interface MedicationSnapshot {
  currentMeds: string;
  recentChanges: string;
}

export interface RiskFactor {
  category: string;
  score: number; // 1-100
  intensity: 'Low' | 'Moderate' | 'High' | 'Critical';
  description: string;
}

export interface MosaicRxOutput {
  personalizedSummary: string; // 3-5 sentences
  riskTable: RiskHypothesis[]; // Bayesian-like table
  mechanisticNarrative: string; // Deep clinical logic
  explainableUncertainty: string; // Narrative on uncertainty
  summarySentence: string; // The 1-2 liner through-line
  precisionGuidelines: string[];
  riskHeatMap: RiskFactor[];
  discussionPrompts: string[]; // Clinician-safe questions
  visualAidPrompt?: string;
  cohortComparison?: {
    riskDecile: number;
    comparisonNote: string;
    populationMatchDescription: string;
    similarCaseIds: string[];
  };
  clinicalGrounding?: {
    source: string;
    description: string;
    url: string;
  }[];
}
