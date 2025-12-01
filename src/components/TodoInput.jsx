import { useState } from "react";

const TodoInput = ({ onAdd }) => {
  const [text, setText] = useState("");
  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  };
  const onEnter = (e) => {
    if (e.key == "Enter") submit();
  };

  return (
    <div className="todo-input-container">
      <input
        type="text"
        placeholder="Enter Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onEnter}
        className="todo-input"
      />
      <button
        onClick={() => submit()}
        className="add-btn"
        disabled={!text.trim()}
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;
