function About() {
  return (
    <section className="mb-10 text-left">
      {/* Заголовок із лінією-розділювачем у стилі всієї роботи */}
      <h3 className="text-lg font-semibold border-b border-[#595654]/20 pb-2 mb-4 uppercase tracking-wider text-[#595654]">
        Про себе
      </h3>
      
      {/* Твій основний текст із приємним міжрядковим інтервалом */}
      <p className="text-[15px] leading-relaxed text-slate-700 text-justify">
        Студентка 3 курсу управління інформаційною безпекою. Маю теоретичні та практичні знання у сфері кібербезпеки, здобуті під час навчання. 
        Шукаю посаду, де зможу застосувати свої навички та розвиватися в професії. Готова швидко вчитися, відповідальна та націлена на результат.
      </p>
    </section>
  );
}

export default About;