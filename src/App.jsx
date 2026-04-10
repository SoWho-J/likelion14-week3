import { useState } from "react";
import MemoInsert from "./MemoInsert";
import Memolist from "./Memolist";

function App() {
  const [memos, setMemos] = useState([]);

  function addMemo(text) {
    const newMemo = { id: Date.now(), text };
    setMemos([newMemo, ...memos]);
  }

  function deleteMemo(id) {
    setMemos(memos.filter((memo) => memo.id !== id));
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#faf6e5ff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "60px",
      }}
    >
      <h2 className="memo-title">MemoList</h2>
      <MemoInsert onAdd={addMemo} />
      <Memolist memos={memos} onDelete={deleteMemo} />
    </div>
  );
}

export default App;
