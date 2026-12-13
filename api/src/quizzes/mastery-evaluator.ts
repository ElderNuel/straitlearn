export interface QuizQuestionInput {
  id: string
  correctOptionIndex: number
  remedialHint: string | string[]
}

export function evaluateQuizSubmission(
  questions: QuizQuestionInput[],
  answers: Record<string, number>,
  passingThreshold = 70,
) {
  const correctCount = questions.reduce(
    (count, question) => count + (answers[question.id] === question.correctOptionIndex ? 1 : 0),
    0,
  )
  const score = questions.length ? Math.round((correctCount / questions.length) * 100) : 0
  const passed = score >= passingThreshold
  const missed = questions.filter((question) => answers[question.id] !== question.correctOptionIndex)
  return {
    score,
    passed,
    mastered: passed,
    unlockedRemedial: !passed,
    remedialHints: passed ? [] : missed.map((question) => question.remedialHint),
  }
}
