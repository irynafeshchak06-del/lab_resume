import { useEffect, useState } from "react";

function Footer() {
  const [info, setInfo] = useState({
    os: "",
    browser: "",
    lang: "",
  });

  useEffect(() => {
    const ua = navigator.userAgent;
    const getBrowser = () => {
      if (ua.includes("Firefox")) return "Firefox";
      if (ua.includes("Edg")) return "Edge";
      if (ua.includes("Chrome")) return "Chrome";
      if (ua.includes("Safari")) return "Safari";
      return "Unknown";
    };

    const os = [
      ["Win", "Windows"],
      ["Mac", "MacOS"],
      ["Linux", "Linux"],
      ["Android", "Android"],
      ["iPhone", "iOS"],
    ].find(([key]) => ua.includes(key))?.[1] || "Unknown";

    const newInfo = {
      os,
      browser: getBrowser(),
      lang: navigator.language,
    };

    localStorage.setItem("systemInfo", JSON.stringify(newInfo));
    setInfo(newInfo);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#595654] text-[#dedad7] p-[10px] shadow-[5px_10px_30px_rgba(0,0,0,0.4)] text-left z-40">
      ОС: {info.os} | ...Браузер: {info.browser} | Мова: {info.lang}
    </div>
  );
}

export default Footer;