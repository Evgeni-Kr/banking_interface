import logo from "../logo.svg";
import menuItem from "../assets/json/menuElemens.json";
import "../assets/styles/menu.css"

export default function Menu() {
    if (!menuItem || menuItem.length === 0) return (<div><strong>Загрузка меню</strong></div>)
    console.log(menuItem[0]);
    return (
        <nav className={"menu"}>
            <MenuHeader/>
            <ul className={"page_list"}>
                <UlElement text={menuItem[0]?.text} link={menuItem[0]?.link} svg={menuItem[0]?.svg}/>
                <UlElement text={menuItem[1]?.text} link={menuItem[1]?.link} svg={menuItem[1]?.svg}/>
                <UlElement text={menuItem[2]?.text} link={menuItem[2]?.link} svg={menuItem[2]?.svg}/>
                <UlElement text={menuItem[3]?.text} link={menuItem[3]?.link} svg={menuItem[3]?.svg}/>
            </ul>
            <MenuFooter items={menuItem}/>
        </nav>
    );
}

function UlElement({text, link, svg}) {
    return (
        <li>
            <svg viewBox="0 0 30 30">
                <path d={svg}/>
            </svg>
            <a href={link}>{text}</a></li>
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
                <UlElement text={items[4]?.text} link={items[4]?.link} svg={menuItem[4]?.svg}/>
                <UlElement text={items[5]?.text} link={items[5]?.link} svg={menuItem[5]?.svg}/>
            </ul>
        </footer>
    );
}