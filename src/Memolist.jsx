import MemoItem from "./MemoItem";

function Memolist({ memos, onDelete }) {
  return (
    <div style={{ marginTop: "20px" }}>
      {memos.map((memo) => (
        <MemoItem key={memo.id} memo={memo} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default Memolist;
