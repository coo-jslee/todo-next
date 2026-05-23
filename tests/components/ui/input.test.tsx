import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Input } from '@/components/ui/input'

describe('Input', () => {
  it('placeholder 텍스트를 표시한다', () => {
    render(<Input placeholder="여기에 입력하세요" />)
    expect(screen.getByPlaceholderText('여기에 입력하세요')).toBeInTheDocument()
  })

  it('input 요소로 렌더링된다', () => {
    render(<Input placeholder="입력" />)
    expect(screen.getByPlaceholderText('입력').tagName).toBe('INPUT')
  })

  it('사용자 입력 값이 반영된다', async () => {
    render(<Input placeholder="입력" />)
    const input = screen.getByPlaceholderText('입력')
    await userEvent.type(input, '테스트 텍스트')
    expect(input).toHaveValue('테스트 텍스트')
  })

  it('onChange 핸들러가 입력마다 호출된다', async () => {
    const handleChange = vi.fn()
    render(<Input onChange={handleChange} placeholder="입력" />)
    await userEvent.type(screen.getByPlaceholderText('입력'), 'abc')
    expect(handleChange).toHaveBeenCalledTimes(3)
  })

  it('onKeyDown 핸들러가 키 입력 시 호출된다', async () => {
    const handleKeyDown = vi.fn()
    render(<Input onKeyDown={handleKeyDown} placeholder="입력" />)
    await userEvent.type(screen.getByPlaceholderText('입력'), '{Enter}')
    expect(handleKeyDown).toHaveBeenCalled()
    expect(handleKeyDown.mock.calls[0][0].key).toBe('Enter')
  })

  it('controlled 모드에서 value prop이 반영된다', () => {
    render(<Input value="초기값" onChange={() => {}} placeholder="입력" />)
    expect(screen.getByPlaceholderText('입력')).toHaveValue('초기값')
  })

  it('disabled 상태에서 입력이 비활성화된다', () => {
    render(<Input disabled placeholder="비활성" />)
    expect(screen.getByPlaceholderText('비활성')).toBeDisabled()
  })

  it('type prop이 전달된다', () => {
    render(<Input type="email" placeholder="이메일" />)
    expect(screen.getByPlaceholderText('이메일')).toHaveAttribute('type', 'email')
  })

  it('className prop이 적용된다', () => {
    render(<Input className="custom-input" placeholder="입력" />)
    expect(screen.getByPlaceholderText('입력')).toHaveClass('custom-input')
  })
})
