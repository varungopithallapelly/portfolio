// Vapi voice assistants used on the site.
// The public key is public by design: it can only start calls. Never put the private key here.
// Every call spends Vapi and Inworld credit, so nothing starts until a visitor clicks.
export const VAPI_PUBLIC_KEY = 'ae05102d-6db4-429e-be3a-7373ff67117d'

export type AssistantKey = 'clone' | 'support'

export type Assistant = {
  key: AssistantKey
  id: string
  name: string
  short: string
  hue: 'accent' | 'green'
  description: string
}

export const ASSISTANTS: Record<AssistantKey, Assistant> = {
  // Varun's own-voice assistant. This is the phone version; swap the ID for a web copy if one is made.
  clone: {
    key: 'clone',
    id: '64f6ee8b-3fdc-41e6-9a4c-a9e7a1451a7e',
    name: 'Varun’s AI',
    short: 'my AI',
    hue: 'accent',
    description: 'Speaks in my cloned voice and answers from my CV. Ask it anything a recruiter would.',
  },
  // The multi-client support agent built for three optical stores.
  support: {
    key: 'support',
    id: '20179215-b12a-428f-8032-3a3798aab51a',
    name: 'Optical gallery agent',
    short: 'the gallery agent',
    hue: 'green',
    description: 'The inbound agent I built for three optical gallery franchises. Ask about bookings, services or prices.',
  },
}

// Example questions, shown as hints only. Nothing is sent as text.
export const suggestedQuestions = [
  'What did you build at SD Care?',
  'How does the payroll engine work?',
  'What kind of role are you looking for?',
]
