import { useEffect, useState } from "react";
import Logo from "../assets/taskmateLogo.png";

const Header = () => {
  const [theme, setTheme] = useState(
    JSON.parse(localStorage.getItem("theme")) || "dark",
  );

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
    let changeTheme = document.documentElement;
    changeTheme.removeAttribute("class");
    changeTheme.classList.add(theme);
  }, [theme]);

  return (
    <header>
      <div className="logo">
        <img src={Logo} alt="TaskMate Logo" />
      </div>

      <div className="themeSelectors">
        <span onClick={() => setTheme("light")} className="light"></span>
        <span onClick={() => setTheme("medium")} className="medium"></span>
        <span onClick={() => setTheme("dark")} className="dark"></span>
        <span
          onClick={() => setTheme("gradientOne")}
          className="gradientOne"
        ></span>
        <span
          onClick={() => setTheme("gradientTwo")}
          className="gradientTwo"
        ></span>
        <span
          onClick={() => setTheme("gradientThree")}
          className="gradientThree"
        ></span>
      </div>
    </header>
  );
};

export default Header;
