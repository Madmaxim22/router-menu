import { NavLink } from "react-router";

export default function Menu() {
  return (
    <nav className="menu">
      <NavLink to="/" className={({ isActive }) => isActive ? 'menu__item-active' : 'menu__item'} end>Главная</NavLink>
      <NavLink to="/drift" className={({ isActive }) => isActive ? 'menu__item-active' : 'menu__item'}>Дрифт</NavLink>
      <NavLink to="/time-attack" className={({ isActive }) => isActive ? 'menu__item-active' : 'menu__item'}>TimeAttack</NavLink>
      <NavLink to="/forza" className={({ isActive }) => isActive ? 'menu__item-active' : 'menu__item'}>Forza</NavLink>
    </nav>
  )
}