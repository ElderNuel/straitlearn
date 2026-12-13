import { evaluateQuizSubmission } from './mastery-evaluator'

describe('Guided Remedial Mastery', () => {
  const makeQuestions = (count: number, remedialHint: string | string[] = 'Try again') =>
    Array.from({ length: count }, (_, index) => ({
      id: `q${index + 1}`,
      correctOptionIndex: 0,
      remedialHint,
    }))

  it('masters exactly at the 70 percent boundary', () => {
    const questions = makeQuestions(10)
    const answers = Object.fromEntries(
      questions.slice(0, 7).map((question) => [question.id, 0]),
    )
    const result = evaluateQuizSubmission(questions, answers)

    expect(result.score).toBe(70)
    expect(result.passed).toBe(true)
    expect(result.mastered).toBe(true)
    expect(result.unlockedRemedial).toBe(false)
    expect(result.remedialHints).toEqual([])
  })

  it('treats a 69 percent score as failure and unlocks remediation', () => {
    const questions = makeQuestions(100)
    const answers = Object.fromEntries(
      questions.slice(0, 69).map((question) => [question.id, 0]),
    )
    const result = evaluateQuizSubmission(questions, answers)

    expect(result.score).toBe(69)
    expect(result.passed).toBe(false)
    expect(result.mastered).toBe(false)
    expect(result.unlockedRemedial).toBe(true)
  })

  it('returns only hints for missed questions', () => {
    const questions = [
      { id: 'q1', correctOptionIndex: 1, remedialHint: 'Make equal piles.' },
      { id: 'q2', correctOptionIndex: 0, remedialHint: ['Count again.', 'Use groups.'] },
    ]
    const result = evaluateQuizSubmission(questions, { q1: 1, q2: 1 })

    expect(result.score).toBe(50)
    expect(result.remedialHints).toEqual([['Count again.', 'Use groups.']])
  })

  it('returns zero for an empty quiz', () => {
    expect(evaluateQuizSubmission([], {})).toEqual({
      score: 0,
      passed: false,
      mastered: false,
      unlockedRemedial: true,
      remedialHints: [],
    })
  })
})
