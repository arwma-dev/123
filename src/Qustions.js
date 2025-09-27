import React, { useState } from "react";

export default function Qustions() {
  // ✅ الحالة الخاصة بالمهام
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // ✅ الحالة الخاصة بالعداد
  const [count, setCount] = useState(0);

  // ✅ الحالة الخاصة بالمستخدم
  const [user, setUser] = useState({ name: "أحمد", age: 20 });

  // إضافة مهمة جديدة
  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
      setNewTodo("");
    }
  };

  // تبديل حالة المهمة
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // ✅ مكون الكارد
  const Card = ({ title, children, icon = "📄" }) => {
    return (
      <div className="q-card">
        {title && (
          <div className="q-card-header">
            <span className="q-card-icon">{icon}</span>
            <h3>{title}</h3>
          </div>
        )}
        <div className="q-card-content">{children}</div>
      </div>
    );
  };

  // ✅ مكون العداد
  const Counter = ({ value, onIncrement, onDecrement, label = "العداد" }) => (
    <div className="q-counter-widget">
      <h4>{label}</h4>
      <div className="q-counter-controls">
        <button className="q-btn" onClick={onDecrement}>
          -
        </button>
        <span className="q-counter-value">{value}</span>
        <button className="q-btn" onClick={onIncrement}>
          +
        </button>
      </div>
      <div className="q-counter-stats">
        <span>القيمة: {value}</span>
        <span>المربع: {value * value}</span>
        <span>النسبة: {value}%</span>
      </div>
    </div>
  );

  // ✅ مكون قائمة المهام
  const TodoList = ({ todos, onToggle, onAdd, newTodo, setNewTodo }) => (
    <div className="q-todo-list">
      <div className="q-todo-input">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="أدخل مهمة جديدة..."
        />
        <button onClick={onAdd}>➕ إضافة</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            onClick={() => onToggle(todo.id)}
            className={todo.completed ? "completed" : ""}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );

  // ✅ الصفحة الرئيسية
  return (
    <div className="q-page">
      <h1>💡 أمثلة عملية شاملة</h1>

      <Card title="📝 تطبيق إدارة المهام" icon="✅">
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onAdd={addTodo}
          newTodo={newTodo}
          setNewTodo={setNewTodo}
        />
      </Card>

      <Card title="🎯 مجموعة عدادات" icon="🔢">
        <div className="q-counter-grids">
          <Counter
            value={count}
            onIncrement={() => setCount(count + 1)}
            onDecrement={() => setCount(count - 1)}
            label="العداد الرئيسي"
          />
          <Counter
            value={user.age}
            onIncrement={() => setUser({ ...user, age: user.age + 1 })}
            onDecrement={() => setUser({ ...user, age: user.age - 1 })}
            label="عمر المستخدم"
          />
        </div>
      </Card>

      <Card title="📊 إحصائيات التطبيق" icon="📈">
        <div className="q-stats-grid">
          <div className="q-stat-card">
            <h4>عدد المهام</h4>
            <span className="q-stat-number">{todos.length}</span>
          </div>
          <div className="q-stat-card">
            <h4>المكتمل</h4>
            <span className="q-stat-number">
              {todos.filter((t) => t.completed).length}
            </span>
          </div>
          <div className="q-stat-card">
            <h4>قيمة العداد</h4>
            <span className="q-stat-number">{count}</span>
          </div>
          <div className="q-stat-card">
            <h4>عمر المستخدم</h4>
            <span className="q-stat-number">{user.age}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
