import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('children 텍스트를 렌더링한다', () => {
    render(<Button>저장</Button>)
    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument()
  })

  it('기본 variant에 bg-primary 클래스가 적용된다', () => {
    render(<Button>확인</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-primary')
  })

  it('outline variant에 border 클래스가 적용된다', () => {
    render(<Button variant="outline">취소</Button>)
    expect(screen.getByRole('button')).toHaveClass('border-border')
  })

  it('ghost variant에 hover 클래스가 적용된다', () => {
    render(<Button variant="ghost">삭제</Button>)
    expect(screen.getByRole('button')).toHaveClass('hover:bg-muted')
  })

  it('icon size에 size-8 클래스가 적용된다', () => {
    render(<Button size="icon">+</Button>)
    expect(screen.getByRole('button')).toHaveClass('size-8')
  })

  it('sm size에 h-7 클래스가 적용된다', () => {
    render(<Button size="sm">작은 버튼</Button>)
    expect(screen.getByRole('button')).toHaveClass('h-7')
  })

  it('클릭 시 onClick 핸들러가 호출된다', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>클릭</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('disabled 상태에서는 onClick이 호출되지 않는다', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} disabled>비활성</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('className prop이 기존 클래스와 병합된다', () => {
    render(<Button className="custom-class">버튼</Button>)
    expect(screen.getByRole('button')).toHaveClass('custom-class')
    expect(screen.getByRole('button')).toHaveClass('bg-primary')
  })
})
