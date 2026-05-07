import logo from "../logo.svg";
import menuItem from "../assets/json/menuElemens.json";
import "../assets/styles/menu.css"
import {NavLink} from "react-router-dom";

export default function Menu() {
    if (!menuItem || menuItem.length === 0) return (<div><strong>Загрузка меню</strong></div>)
    console.log(menuItem[0]);
    return (
        <nav className={"menu"}>
            <MenuHeader/>
            <ul className={"page_list"}>
                {menuItem.slice(0, 4).map((item, index) => (
                    <UlElement
                        key={index}
                        text={item.text}
                        link={item.link}
                        svg={item.svg}
                        active={item.text === "Переводы"}
                    />
                ))}
            </ul>
            <MenuFooter items={menuItem}/>
        </nav>
    );
}

function UlElement({ text, link, svg }) {
    return (
        <li>
            <NavLink
                to={link}
                className={({isActive}) => isActive ? "active" : ""}
            >
                <svg viewBox="0 0 30 30">
                    <path d={svg}/>
                </svg>

                <span>{text}</span>
            </NavLink>
        </li>
    );
}
function MenuHeader() {
    return (
        <header className={"menu_header"}>
            <img className={'logo'} src={logo} alt={"logo"}/>
            <div className={"slogan"}>
                <h1 className={"bank_name"}>ПроБанк</h1>
                <h2 className={'motto'}>Ваш надёжный банк</h2>
            </div>
        </header>
    );

}

function MenuFooter({items}) {
    if (!items || items.length < 5) {
        return <footer>Меню не загружено</footer>;
    }

    return (

            <footer>
                <ul className={"footer_menu"}>
                    {menuItem.slice(4, 6).map((item, index) => (
                        <UlElement
                            key={index}
                            text={item.text}
                            link={item.link}
                            svg={item.svg}
                        />
                    ))}
                </ul>
            </footer>
    );
}