import { useState } from "react";

function MemoInsert({ onAdd }) {
  const [text, setText] = useState("");

  function clickCheck() {
    if (text.trim() === "") return;
    onAdd(text);
    setText("");
  }

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="메모를 입력하세요"
        style={{
          padding: "13px",
          width: "365px",
          fontSize: "16px",
          marginRight: "10px",
          border: "2px solid #d0d1c9ff",
          borderRadius: "15px",
        }}
      />
      <button onClick={clickCheck} className="btn-add">
        추가
      </button>
    </div>
  );
}

export default MemoInsert;
