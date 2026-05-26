function Skills() {
  return (
    <section className="mb-8 px-2">

      <h3 className="text-[17px] font-bold border-b border-[#dedad7]/40 pb-2 mb-4 uppercase tracking-widest text-[#dedad7]">
        Навички
      </h3>
      

      <ul className="space-y-3 text-sm text-[#dedad7]/90 font-medium">
        <li className="flex items-center gap-2">
          <span className="text-[#dedad7]/50 text-[10px]">▶</span> OSINT
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#dedad7]/50 text-[10px]">▶</span> Управління базами даних (SQL)
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#dedad7]/50 text-[10px]">▶</span> Фронтенд розробка (HTML/CSS)
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#dedad7]/50 text-[10px]">▶</span> Веб-дизайн
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#dedad7]/50 text-[10px]">▶</span> Графічний дизайн
        </li>
      </ul>
    </section>
  );
}

export default Skills;