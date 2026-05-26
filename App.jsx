import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Sidebar from './components/Sidebar'; 
import Footer from './components/Footer';
import Comments from './components/Comments';
import Feedback from './components/Feedback';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function App() {
  return (
    <div className="min-h-screen flex justify-center items-center py-12 px-4 mb-12">
      {/* Головний контейнер із тінню та закругленими кутами */}
      <div className="flex w-full max-w-[850px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-2xl overflow-hidden bg-white">
        
        {/* ЛІВА КОЛОНКА (Sidebar) */}
        <Sidebar />

        {/* ПРАВА КОЛОНКА */}
        <main className="w-[63%] p-12 flex flex-col justify-between">
          <div>
            <Header />
            <About />
            <Education />
          </div>
        </main>
      </div>

      {/* Наші нові скрипти та модалки з ЛР4 за прикладом Даніели */}
      <ThemeToggle />
      <Comments />
      <Feedback />
      <Footer />
    </div>
  );
}

export default App;