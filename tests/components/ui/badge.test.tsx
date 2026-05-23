import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from '@/components/ui/badge'

describe('Badge', () => {
  it('텍스트 내용을 렌더링한다', () => {
    render(<Badge>5개 남음</Badge>)
    expect(screen.getByText('5개 남음')).toBeInTheDocument()
  })

  it('span 요소로 렌더링된다', () => {
    render(<Badge>라벨</Badge>)
    expect(screen.getByText('라벨').tagName).toBe('SPAN')
  })

  it('secondary variant에 bg-secondary 클래스가 적용된다', () => {
    render(<Badge variant="secondary">보조</Badge>)
    expect(screen.getByText('보조')).toHaveClass('bg-secondary')
  })

  it('outline variant에 border-border 클래스가 적용된다', () => {
    render(<Badge variant="outline">아웃라인</Badge>)
    expect(screen.getByText('아웃라인')).toHaveClass('border-border')
  })

  it('destructive variant에 text-destructive 클래스가 적용된다', () => {
    render(<Badge variant="destructive">오류</Badge>)
    expect(screen.getByText('오류')).toHaveClass('text-destructive')
  })

  it('className prop이 병합된다', () => {
    render(<Badge className="custom-badge">태그</Badge>)
    expect(screen.getByText('태그')).toHaveClass('custom-badge')
  })

  it('0을 포함한 숫자 값을 렌더링한다', () => {
    render(<Badge>0개 남음</Badge>)
    expect(screen.getByText('0개 남음')).toBeInTheDocument()
  })
})
