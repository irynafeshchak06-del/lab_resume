function ShortInfo() {
  return (
    <section className="mb-10 px-2 text-left">
     
      <h3 className="text-[17px] font-bold border-b border-[#dedad7]/40 pb-2 mb-6 uppercase tracking-widest text-[#dedad7]">
        Особисті дані
      </h3>
      
      {/* Список контактів із акцентом на деталі */}
      <div className="space-y-4 text-sm text-[#dedad7]/90 font-medium">
        <div>
          <p className="text-[11px] uppercase tracking-tighter opacity-60 mb-1 text-[#dedad7]">Адреса</p>
          <p className="leading-tight text-[#dedad7]">м. Львів</p>
        </div>
        
        <div>
          <p className="text-[11px] uppercase tracking-tighter opacity-60 mb-1 text-[#dedad7]">Телефон</p>
          <p className="leading-tight text-[#dedad7]">+380976862408</p>
        </div>
        
        <div>
          <p className="text-[11px] uppercase tracking-tighter opacity-60 mb-1 text-[#dedad7]">Електронна адреса</p>
          <p className="leading-tight break-all text-[#dedad7]">irynafeshchak.06@gmail.com</p>
        </div>
        
        <div>
          <p className="text-[11px] uppercase tracking-tighter opacity-60 mb-1 text-[#dedad7]">Дата народження</p>
          <p className="leading-tight text-[#dedad7]">18.05.2006</p>
        </div>
      </div>
    </section>
  );
}

export default ShortInfo;