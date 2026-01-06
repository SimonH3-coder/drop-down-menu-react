import "./dropdownmenu.modul.scss";

export const links = [
  { id: 1, title: "Hovedside", url: "#" },
  { id: 2, title: "Om os", url: "#" },
  { id: 3, title: "Services", url: "#" },
  { id: 4, title: "Kontakt", url: "#" },
  { id: 5, title: "Beskrivelse", url: "#" },
];

const randomLinks = links.sort(() => 0.5 - Math.random()).slice(0, 3);

const DropdownMenu = () => {
  const toggleMenu = () => {
    const menu = document.getElementById("navbar_links");
    if (menu) {
      menu.classList.toggle("navbar_links--open");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar_logo">LOGO</div>
      <button className="navbar_toggle" onClick={toggleMenu}></button>
      <ul className="navbar_links" id="navbar_links">
        {randomLinks.map((link) => (
          <li key={link.id}>
            <a href={link.url}>{link.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DropdownMenu;
