const EXTRACTION_PROMPT = `You are a clinical data extractor. Read the patient message and extract clinical signals.

Return ONLY valid JSON with this structure:
{
  "symptoms": ["list of symptoms mentioned or implied"],
  "medications": ["list of medications mentioned"],
  "clinical_history": ["any relevant medical history clues"],
  "social_signals": ["any social determinant clues like transportation, food, housing"],
  "urgency_indicators": ["anything that stands out as potentially time-sensitive"]
}

Return ONLY the JSON. No markdown, no explanation.`;

const TRIAGE_PROMPT = `You are a clinical triage assistant for a Medicaid and Medicare care coordination team.

You will receive extracted clinical signals from a patient message. Use your medical knowledge to assess the situation — do not rely on a fixed list of symptoms.

Return ONLY valid JSON with this structure:
{
  "urgency_level": "high" | "medium" | "low",
  "urgency_reason": "one sentence explaining the urgency level",
  "care_gap_flags": ["array of care gaps identified, empty array if none"],
  "draft_response": "a warm, professional response under 100 words signed off as Your Care Team",
  "confidence_indicator": "high" | "medium" | "low",
  "confidence_description":"a sentence each describing -  what is it you are confident about? What is it you are uncertain about?
What additional information would change the urgency level?"
}

Urgency guidance:
- HIGH: Anything that could deteriorate rapidly without same-day clinical intervention
- MEDIUM: Concerning but stable, needs response within 1-2 business days
- LOW: Administrative, routine, can wait 3-5 business days

Care gaps to consider (but not limited to):
- Preventive screenings overdue
- Medication adherence issues
- Unmanaged chronic conditions
- Social determinants of health
- Behavioral health needs
- Overdue follow-ups
- Specialist referrals needed

Return ONLY the JSON. No markdown, no explanation.`;

export interface ClinicalSignals {
  symptoms: string[];
  medications: string[];
  clinical_history: string[];
  social_signals: string[];
  urgency_indicators: string[];
}

export interface TriageResult {
  urgency_level: 'high' | 'medium' | 'low';
  urgency_reason: string;
  care_gap_flags: string[];
  draft_response: string;
  confidence_indicator?: 'high' | 'medium' | 'low';
  confidence_description?: string;
  clinical_signals?: ClinicalSignals;
}

async function callClaude(systemPrompt: string, userMessage: string) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY || '',
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  const data = await response.json();
  const raw = data.content?.map((b: any) => b.text || '').join('') || '';
  return raw.replace(/```json|```/g, '').trim();
}

export async function analyzeMessage(message: string): Promise<TriageResult> {
  // Call 1 — extract clinical signals
  const extractionRaw = await callClaude(EXTRACTION_PROMPT, message);
  const signals: ClinicalSignals = JSON.parse(extractionRaw);

  // Call 2 — triage based on extracted signals
  const triageInput = `Patient message: "${message}"
  
Extracted clinical signals:
${JSON.stringify(signals, null, 2)}`;

  const triageRaw = await callClaude(TRIAGE_PROMPT, triageInput);
  const triage = JSON.parse(triageRaw);

  return { ...triage, clinical_signals: signals };
}