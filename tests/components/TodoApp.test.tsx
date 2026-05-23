import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import TodoApp from '@/components/TodoApp'

beforeEach(() => {
  localStorage.clear()
})

describe('초기 렌더링', () => {
  it('제목, 입력창, 필터 버튼, 빈 상태 메시지를 표시한다', async () => {
    render(<TodoApp />)
    expect(await screen.findByText('TODO')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('새 할 일을 입력하세요...')).toBeInTheDocument()
    expect(screen.getByText('전체')).toBeInTheDocument()
    expect(screen.getByText('진행 중')).toBeInTheDocument()
    expect(screen.getByText('완료')).toBeInTheDocument()
    expect(screen.getByText('할 일이 없습니다')).toBeInTheDocument()
    expect(screen.getByText('0개 남음')).toBeInTheDocument()
  })
})

describe('할 일 추가', () => {
  it('Enter 키로 할 일을 추가하고 입력창을 비운다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '장보기{Enter}')
    expect(screen.getByText('장보기')).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('+ 버튼 클릭으로 할 일을 추가한다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '운동하기')
    // + 버튼은 입력창과 같은 div 안에 있는 유일한 버튼
    const addButton = within(input.closest('div')!).getByRole('button')
    await userEvent.click(addButton)
    expect(screen.getByText('운동하기')).toBeInTheDocument()
  })

  it('빈 입력은 추가하지 않는다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '{Enter}')
    expect(screen.getByText('할 일이 없습니다')).toBeInTheDocument()
  })

  it('공백만 있는 입력은 추가하지 않는다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '   {Enter}')
    expect(screen.getByText('할 일이 없습니다')).toBeInTheDocument()
  })

  it('여러 항목을 추가하면 최신 항목이 상단에 표시된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '첫 번째{Enter}')
    await userEvent.type(input, '두 번째{Enter}')
    const items = screen.getAllByRole('listitem')
    expect(within(items[0]).getByText('두 번째')).toBeInTheDocument()
    expect(within(items[1]).getByText('첫 번째')).toBeInTheDocument()
  })
})

describe('카운트 배지', () => {
  it('할 일 추가 시 남은 카운트가 증가한다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일 1{Enter}')
    expect(screen.getByText('1개 남음')).toBeInTheDocument()
    await userEvent.type(input, '할 일 2{Enter}')
    expect(screen.getByText('2개 남음')).toBeInTheDocument()
  })

  it('완료 처리 시 완료 배지가 나타난다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일{Enter}')
    expect(screen.queryByText('1개 완료')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox'))
    expect(screen.getByText('0개 남음')).toBeInTheDocument()
    expect(screen.getByText('1개 완료')).toBeInTheDocument()
  })
})

describe('할 일 완료 토글', () => {
  it('체크박스 클릭 시 라벨에 line-through 스타일이 적용된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '독서하기{Enter}')
    const label = screen.getByText('독서하기')
    expect(label).not.toHaveClass('line-through')
    await userEvent.click(screen.getByRole('checkbox'))
    expect(label).toHaveClass('line-through')
  })

  it('재클릭 시 완료 상태가 해제된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '독서하기{Enter}')
    const checkbox = screen.getByRole('checkbox')
    await userEvent.click(checkbox)
    await userEvent.click(checkbox)
    expect(screen.getByText('독서하기')).not.toHaveClass('line-through')
    expect(screen.getByText('1개 남음')).toBeInTheDocument()
  })
})

describe('할 일 삭제', () => {
  it('삭제 버튼 클릭 시 해당 항목이 제거된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '삭제할 항목{Enter}')
    expect(screen.getByText('삭제할 항목')).toBeInTheDocument()
    const item = screen.getByText('삭제할 항목').closest('li')!
    await userEvent.click(within(item).getByRole('button'))
    expect(screen.queryByText('삭제할 항목')).not.toBeInTheDocument()
  })

  it('여러 항목 중 특정 항목만 삭제된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '항목 A{Enter}')
    await userEvent.type(input, '항목 B{Enter}')
    const itemA = screen.getByText('항목 A').closest('li')!
    await userEvent.click(within(itemA).getByRole('button'))
    expect(screen.queryByText('항목 A')).not.toBeInTheDocument()
    expect(screen.getByText('항목 B')).toBeInTheDocument()
  })

  it('마지막 항목 삭제 후 빈 상태 메시지가 표시된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '유일한 항목{Enter}')
    const item = screen.getByText('유일한 항목').closest('li')!
    await userEvent.click(within(item).getByRole('button'))
    expect(screen.getByText('할 일이 없습니다')).toBeInTheDocument()
  })
})

describe('필터', () => {
  it('"진행 중" 필터는 완료된 항목을 숨긴다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일 A{Enter}')
    await userEvent.type(input, '할 일 B{Enter}')
    // 렌더 순서: [할 일 B(index 0), 할 일 A(index 1)]
    const checkboxes = screen.getAllByRole('checkbox')
    await userEvent.click(checkboxes[1]) // 할 일 A 완료
    await userEvent.click(screen.getByText('진행 중'))
    expect(screen.queryByText('할 일 A')).not.toBeInTheDocument()
    expect(screen.getByText('할 일 B')).toBeInTheDocument()
  })

  it('"완료" 필터는 진행 중인 항목을 숨긴다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일 A{Enter}')
    await userEvent.type(input, '할 일 B{Enter}')
    const checkboxes = screen.getAllByRole('checkbox')
    await userEvent.click(checkboxes[1]) // 할 일 A 완료
    await userEvent.click(screen.getByText('완료'))
    expect(screen.getByText('할 일 A')).toBeInTheDocument()
    expect(screen.queryByText('할 일 B')).not.toBeInTheDocument()
  })

  it('"전체" 필터는 완료/진행 중 항목을 모두 표시한다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일 A{Enter}')
    await userEvent.type(input, '할 일 B{Enter}')
    const checkboxes = screen.getAllByRole('checkbox')
    await userEvent.click(checkboxes[1])
    await userEvent.click(screen.getByText('완료'))
    await userEvent.click(screen.getByText('전체'))
    expect(screen.getByText('할 일 A')).toBeInTheDocument()
    expect(screen.getByText('할 일 B')).toBeInTheDocument()
  })

  it('"완료" 필터에서 완료 항목이 없으면 전용 안내 메시지를 표시한다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일{Enter}')
    await userEvent.click(screen.getByText('완료'))
    expect(screen.getByText('완료된 항목이 없습니다')).toBeInTheDocument()
  })
})

describe('완료된 항목 일괄 삭제', () => {
  it('완료 항목이 있을 때 "완료된 항목 삭제" 버튼이 나타난다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일{Enter}')
    expect(screen.queryByText('완료된 항목 삭제')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox'))
    expect(screen.getByText('완료된 항목 삭제')).toBeInTheDocument()
  })

  it('완료된 항목만 삭제하고 진행 중 항목은 유지한다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '완료 항목{Enter}')
    await userEvent.type(input, '진행 항목{Enter}')
    const checkboxes = screen.getAllByRole('checkbox')
    await userEvent.click(checkboxes[1]) // 완료 항목 완료 처리
    await userEvent.click(screen.getByText('완료된 항목 삭제'))
    expect(screen.queryByText('완료 항목')).not.toBeInTheDocument()
    expect(screen.getByText('진행 항목')).toBeInTheDocument()
  })
})

describe('localStorage 영속성', () => {
  it('할 일을 추가하면 localStorage에 저장된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '저장 테스트{Enter}')
    const stored = JSON.parse(localStorage.getItem('todos') || '[]')
    expect(stored).toHaveLength(1)
    expect(stored[0].text).toBe('저장 테스트')
    expect(stored[0].completed).toBe(false)
    expect(stored[0].id).toBeDefined()
  })

  it('완료 상태 변경도 localStorage에 반영된다', async () => {
    render(<TodoApp />)
    const input = await screen.findByPlaceholderText('새 할 일을 입력하세요...')
    await userEvent.type(input, '할 일{Enter}')
    await userEvent.click(screen.getByRole('checkbox'))
    const stored = JSON.parse(localStorage.getItem('todos') || '[]')
    expect(stored[0].completed).toBe(true)
  })

  it('기존 localStorage 데이터를 초기 상태로 불러온다', async () => {
    const existingTodos = [
      { id: 'abc', text: '저장된 할 일', completed: false, createdAt: Date.now() },
    ]
    localStorage.setItem('todos', JSON.stringify(existingTodos))
    render(<TodoApp />)
    expect(await screen.findByText('저장된 할 일')).toBeInTheDocument()
    expect(screen.getByText('1개 남음')).toBeInTheDocument()
  })

  it('localStorage에 완료 항목이 있으면 완료 스타일로 불러온다', async () => {
    const existingTodos = [
      { id: 'abc', text: '완료된 할 일', completed: true, createdAt: Date.now() },
    ]
    localStorage.setItem('todos', JSON.stringify(existingTodos))
    render(<TodoApp />)
    const label = await screen.findByText('완료된 할 일')
    expect(label).toHaveClass('line-through')
  })
})
