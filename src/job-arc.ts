import type { CompanyId, Delta, EventDef, RoleId } from './types'
import { ARC_SLIPS } from './arc-slips'

export interface ArcChoice {
  label: string
  detail: string
  text: string
  delta?: Delta
}

export interface ArcBeat {
  title: string
  text: string
  choices: [ArcChoice, ArcChoice]
}

export function jobArc(company: CompanyId, role: RoleId, beats: ArcBeat[], fromChapter = 1): EventDef[] {
  return beats.map((beat, index) => {
    const chapter = fromChapter + index
    const id = `arc-${company}-${role}-${chapter}`
    const previous = chapter === 1 ? undefined : `arc-${company}-${role}-${chapter - 1}`
    const slip = ARC_SLIPS[id]
    return {
      id,
      title: beat.title,
      text: beat.text,
      once: true,
      companies: [company],
      roles: [role],
      ...(previous ? { when: (state) => state.seen[previous] != null } : {}),
      choices: beat.choices.map((choice, choiceIndex) => ({
        label: choice.label,
        detail: choice.detail,
        outcomes: slip && slip.choice === choiceIndex
          ? [
              {
                weight: 3,
                favor: { luck: 0.035, skill: 0.02 },
                text: choice.text,
                delta: choice.delta,
              },
              { weight: 2, text: slip.text, delta: slip.delta },
            ]
          : [{ weight: 1, text: choice.text, delta: choice.delta }],
      })),
    }
  })
}
