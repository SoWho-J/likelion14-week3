function MemoItem({ memo, onDelete }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "13px 16px",
        marginTop: "10px",
        backgroundColor: "white",
        width: "440px",
        border: "2px solid #d0d1c9ff",
        borderRadius: "15px",
      }}
    >
      <span style={{ fontSize: "16px" }}>{memo.text}</span>
      <DeleteButton text="삭제" onClick={() => onDelete(memo.id)} />
    </div>
  );
}

function DeleteButton({ text, onClick }) {
  return (
    <button onClick={onClick} className="btn-delete">
      삭제
    </button>
  );
}

export default MemoItem;
