import ShortInfo from "./ShortInfo";
import Skills from "./Skills";
import Languages from "./Languages";

function Sidebar() {
  return (
    <aside className="w-[37%] bg-[#595654] text-[#dedad7] p-8 flex flex-col gap-8 min-h-full">
      <div className="rounded-2xl overflow-hidden mb-4 border-4 border-[#dedad7]/20 shadow-lg">
        <img src="my_photo.jpg" alt="Фото профіля" className="w-full h-auto object-cover" /> [cite: 538]
      </div>
      <ShortInfo />
      <Skills />
      <Languages />
    </aside>
  );
}
export default Sidebar;