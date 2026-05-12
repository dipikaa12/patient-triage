# Patient Message Triage Tool

A React app that uses the Claude AI API to help care coordinators triage patient messages faster and more consistently.

## The problem

Care coordinators in Medicaid and Medicare environments manage high volumes of incoming patient messages daily. Manually reading and prioritizing each one is slow and inconsistent — urgent messages can get delayed, and coordinators spend significant time drafting routine responses from scratch.

## What it does

A coordinator pastes a patient message into the tool. Claude analyzes it and returns four things:

- **Urgency level** — high, medium, or low, color coded for fast scanning
- **Urgency reason** — one sentence explaining the clinical reasoning
- **Care gap flags** — conditions or needs identified in the message beyond the immediate request
- **Draft response** — an editable, ready-to-send reply in plain language

## How it works technically

The app uses a two-step Claude API pipeline:

**Step 1 — Clinical extraction**
Claude reads the raw message and freely identifies symptoms, medications, history clues, social signals, and urgency indicators. No hardcoded symptom lists — Claude applies its own medical knowledge.

**Step 2 — Triage assessment**
Claude receives the extracted signals as structured context and uses them to assess urgency, flag care gaps, generate a confidence assessment, and draft a response.

This approach produces meaningfully better results than single-prompt or rules-based approaches. For example, a vague message about fatigue and leg swelling correctly surfaces possible heart failure indicators and explains what additional information would change the urgency level.

## Key insight

The prompt is the product decision. Defining urgency thresholds, care gap categories, and response tone in the prompt — and iterating on them — is the core product work. There is no rules engine. Claude does the clinical reasoning.

## Tech stack

- React with TypeScript
- Claude API (claude-sonnet-4-5)
- Two-step prompt pipeline for extraction and triage

## Getting started

```bash
git clone https://github.com/yourusername/patient-triage
cd patient-triage
npm install
```

Create a `.env` file in the project root:

```
REACT_APP_ANTHROPIC_API_KEY=your_key_here
```

Then run:

```bash
npm start
```

## Project structure

```
src/
  components/
    MessageInput.tsx      # Patient message input
    TriageResult.tsx      # Results display with urgency, care gaps, draft response
    HistoryList.tsx       # Session history sorted by urgency
    LoadingBar.tsx        # Progress indicator
  services/
    triage.ts             # Claude API calls and prompt definitions
  App.tsx
```

## What's next

- Persist session history across browser refreshes
- Allow prompt configuration via UI so non-technical users can adjust urgency thresholds
- Add a supervisor review mode for flagging low-confidence assessments
- Integration with EHR or care management platforms

## Note on clinical use

This is a prototype built for demonstration purposes. It is not validated for clinical use and should not be used to make real patient care decisions without appropriate clinical oversight and regulatory review.