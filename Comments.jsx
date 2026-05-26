import { useState } from "react";

function Comments() {
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const loadComments = async () => {
    if (loaded) return;
    try {
      // Твій 20 варіант за журналом!
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/20/comments");
      const data = await res.json();
      setComments(data);
      setLoaded(true);
    } catch {
      alert("Помилка завантаження");
    }
  };

  const openModal = () => {
    setOpen(true);
    loadComments();
  };

  return (
    <>
      <button
        onClick={openModal}
        className="fixed top-[20px] right-[100px] w-[200px] h-[50px] rounded-[8px] bg-[#f2f0f0] font-bold text-[#595654] shadow-md z-50"
      >
        Читати відгуки
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-[#dedad7] p-[25px] rounded-[12px] max-w-[500px] w-[90%] max-h-[75%] overflow-y-auto relative text-[#595654]"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="absolute top-[10px] right-[15px] text-[28px] cursor-pointer font-bold"
              onClick={() => setOpen(false)}
            >
              X
            </span>
            <h3 className="text-xl font-bold mb-4">Відгуки</h3>
            {comments.length === 0 ? (
              <p>Завантаження...</p>
            ) : (
              <ul className="mt-[20px] text-left">
                {comments.map((c) => (
                  <li key={c.id} className="mb-[20px] border-b border-[#595654]/20 pb-[10px]">
                    <strong>{c.name}</strong>
                    <p className="text-sm mt-1">{c.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Comments;