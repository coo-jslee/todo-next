import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Home from '@/app/page'

beforeEach(() => {
  localStorage.clear()
})

describe('Home Page', () => {
  it('TodoApp 컴포넌트를 렌더링한다', async () => {
    render(<Home />)
    expect(await screen.findByText('TODO')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('새 할 일을 입력하세요...')).toBeInTheDocument()
  })

  it('main 요소에 min-h-screen 클래스가 적용된다', async () => {
    render(<Home />)
    await screen.findByText('TODO')
    expect(document.querySelector('main')).toHaveClass('min-h-screen')
  })

  it('페이지에서 할 일을 추가할 수 있다', async () => {
    render(<Home />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '페이지 테스트 할 일{Enter}')
    expect(screen.getByText('페이지 테스트 할 일')).toBeInTheDocument()
  })
})
