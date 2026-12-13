import { ProgressService } from './progress.service'

describe('ProgressService', () => {
  it('keeps the highest score', () => {
    const service = new ProgressService()
    service.sync([{ lessonId: 1, score: 50 }])
    service.sync([{ lessonId: 1, score: 80 }])
    service.sync([{ lessonId: 1, score: 40 }])
    expect(service.findMine()[0].score).toBe(80)
  })

  it('does not add the same lesson twice', () => {
    const service = new ProgressService()
    service.sync([{ lessonId: 2, score: 70 }])
    service.sync([{ lessonId: 2, score: 70 }])
    expect(service.findMine()).toHaveLength(1)
  })
})
