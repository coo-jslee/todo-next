"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus } from "lucide-react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

type Filter = "all" | "active" | "completed";

const STORAGE_KEY = "todos";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setTodos(JSON.parse(stored));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, mounted]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() },
      ...prev,
    ]);
    setInput("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  if (!mounted) return null;

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">TODO</h1>
        <p className="text-muted-foreground text-sm">할 일을 관리하세요</p>
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="새 할 일을 입력하세요..."
          className="flex-1"
        />
        <Button onClick={addTodo} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 justify-center">
        {(["all", "active", "completed"] as Filter[]).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "전체" : f === "active" ? "진행 중" : "완료"}
          </Button>
        ))}
      </div>

      {/* Stats */}
      <div className="flex gap-2 justify-center flex-wrap">
        <Badge variant="secondary">{activeCount}개 남음</Badge>
        {completedCount > 0 && (
          <Badge variant="outline">{completedCount}개 완료</Badge>
        )}
      </div>

      {/* List */}
      <ul className="space-y-2">
        {filtered.length === 0 && (
          <li className="text-center text-muted-foreground py-8 text-sm">
            {filter === "completed" ? "완료된 항목이 없습니다" : "할 일이 없습니다"}
          </li>
        )}
        {filtered.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 rounded-lg border bg-card px-4 py-3 shadow-sm"
          >
            <Checkbox
              checked={todo.completed}
              onCheckedChange={() => toggleTodo(todo.id)}
              id={todo.id}
            />
            <label
              htmlFor={todo.id}
              className={`flex-1 text-sm cursor-pointer select-none ${
                todo.completed ? "line-through text-muted-foreground" : ""
              }`}
            >
              {todo.text}
            </label>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
              onClick={() => deleteTodo(todo.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </li>
        ))}
      </ul>

      {/* Clear completed */}
      {completedCount > 0 && (
        <div className="text-center">
          <Button variant="ghost" size="sm" onClick={clearCompleted}>
            완료된 항목 삭제
          </Button>
        </div>
      )}
    </div>
  );
}
