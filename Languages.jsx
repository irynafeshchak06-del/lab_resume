function Languages() {
  return (
    <section className="mb-8 px-2">
   
      <h3 className="text-[17px] font-bold border-b border-[#dedad7]/40 pb-2 mb-4 uppercase tracking-widest text-[#dedad7]">
        Мови
      </h3>
      
    
      <div className="space-y-3 text-sm text-[#dedad7]/90 font-medium">
        <p className="flex justify-between items-center pr-2">
          <span>Англійська</span>
          <span className="text-xs italic bg-[#dedad7]/10 px-2 py-0.5 rounded border border-[#dedad7]/20 uppercase">
            B2+
          </span>
        </p>
        <p className="flex justify-between items-center pr-2">
          <span>Українська</span>
          <span className="text-xs italic bg-[#dedad7]/10 px-2 py-0.5 rounded border border-[#dedad7]/20 uppercase">
            Рідна
          </span>
        </p>
      </div>
    </section>
  );
}

export default Languages;