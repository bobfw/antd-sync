import { afterAll, beforeAll, vi } from 'vitest'

// 把 console.error 转换成 error，方便断言
const spy = vi.spyOn(console, 'error')
beforeAll(() => {
  spy.mockImplementation((message) => {
    console.log(message)
    throw new Error(message)
  })
})
afterAll(() => {
  spy.mockRestore()
})
