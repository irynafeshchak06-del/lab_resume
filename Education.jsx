function Education() {
  return (
    <section className="mb-10 text-left">
      <h3 className="text-lg font-semibold border-b border-[#595654]/20 pb-2 mb-4 uppercase tracking-wider text-[#595654]">
        Освіта
      </h3>

      {/* Основна освіта */}
      <div className="mb-8">
        <div className="flex justify-between items-baseline mb-1">
          <strong className="text-[16px] text-slate-800 uppercase tracking-tight">
            Бакалавр: Кібербезпека
          </strong>
          <span className="text-sm font-medium text-slate-500">2023 — 2027</span>
        </div>
        <p className="text-slate-700 font-medium italic">
          Національний університет "Львівська Політехніка"
        </p>
        <p className="text-sm text-slate-600 mt-1">
          Спеціальність: Управління інформаційною безпекою
        </p>
      </div>

      {/* Додаткова освіта */}
      <div className="bg-[#595654]/5 p-5 rounded-lg border-l-4 border-[#595654]">
        <h4 className="text-[15px] font-bold text-[#595654] uppercase mb-3">
          Додаткова освіта
        </h4>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="flex items-start">
            <span className="mr-2 text-[#595654]">•</span>
            Всеукраїнське змагання "She Defends: Cyber & OSINT"
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-[#595654]">•</span>
            Курс "Безпека в інтернеті під час війни" (Prometheus)
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-[#595654]">•</span>
            Курс "Learn Python 3.14" (Udemy)
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Education;