import { useEffect, useState } from "react";

function Feedback() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 60000);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div
      id="feedbackModal"
      className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-[1000] bg-black/50"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-[#dedad7] p-[25px] rounded-[12px] w-[90%] max-w-[450px] relative text-[#595654]"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="absolute top-[10px] right-[15px] text-[28px] cursor-pointer font-bold"
          onClick={() => setOpen(false)}
        >
          X
        </span>
        <h2 className="mb-[10px] text-[20px] font-bold text-left">Зворотній зв'язок</h2>
        
        {/* Заміни ВАШ_ЕНДПОІНТ на свій код з Formspree */}
        <form
          action="https://formspree.io/f/XXXXXXXX"
          method="POST"
          className="flex flex-col text-left"
        >
          <label className="mt-[10px] font-semibold">Ім'я:</label>
          <input
            name="name"
            required
            className="w-full font-[Georgia] text-[#595654] border px-2 py-1 rounded"
          />

          <label className="mt-[10px] font-semibold">Email:</label>
          <input
            type="email"
            name="email"
            required
            className="w-full font-[Georgia] text-[#595654] border px-2 py-1 rounded"
          />

          <label className="mt-[10px] font-semibold">Номер телефону:</label>
          <input
            name="phone"
            className="w-full font-[Georgia] text-[#595654] border px-2 py-1 rounded"
          />

          <label className="mt-[10px] font-semibold">Повідомлення:</label>
          <textarea
            name="message"
            required
            className="w-full font-[Georgia] text-[#595654] border px-2 py-1 rounded h-[80px] resize-none"
          ></textarea>

          <button type="submit" className="h-[35px] w-[110px] rounded-[8px] mt-[20px] bg-[#f2f0f0] font-bold font-[Georgia] text-[#595654] shadow-sm hover:bg-white transition-colors">
            Відправити
          </button>
        </form>
      </div>
    </div>
  );
}

export default Feedback;