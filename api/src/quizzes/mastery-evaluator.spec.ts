import { evaluateQuizSubmission } from './mastery-evaluator'

describe('Guided Remedial Mastery', () => {
  const questions = [
    { id: 'q1', correctOptionIndex: 1, remedialHint: ['Count.', 'Make equal piles.'] },
  ]

  it('masters a score at 70 percent', () => {
    expect(evaluateQuizSubmission([
      { id: 'q1', correctOptionIndex: 1, remedialHint: 'Try again' },
      { id: 'q2', correctOptionIndex: 0, remedialHint: 'Try again' },
      { id: 'q3', correctOptionIndex: 2, remedialHint: 'Try again' },
      { id: 'q4', correctOptionIndex: 0, remedialHint: 'Try again' },
      { id: 'q5', correctOptionIndex: 1, remedialHint: 'Try again' },
      { id: 'q6', correctOptionIndex: 2, remedialHint: 'Try again' },
      { id: 'q7', correctOptionIndex: 0, remedialHint: 'Try again' },
      { id: 'q8', correctOptionIndex: 1, remedialHint: 'Try again' },
      { id: 'q9', correctOptionIndex: 2, remedialHint: 'Try again' },
      { id: 'q10', correctOptionIndex: 0, remedialHint: 'Try again' },
    ], { q1:1,q2:0,q3:2,q4:0,q5:1,q6:2,q7:0,q8:1,q9:2,q10:2 }).passed).toBe(true)
  })

  it('unlocks hints below 70 percent', () => {
    const result = evaluateQuizSubmission(questions, { q1: 0 })
    expect(result.score).toBe(0)
    expect(result.passed).toBe(false)
    expect(result.unlockedRemedial).toBe(true)
  })
})
