import data from "../assets/json/svg.json";

//Получает svg из svg.json
export default function AppIcon({ name, className="" }) {

    const item = data.income.find(icon => icon.type === name);

    if (!item) return null;

    const { paths, viewBox } = item.svg;

    return (
        <svg
            className={className}
            viewBox={viewBox}
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            {paths.map((p, i) => (
                <path key={i} d={p}/>
            ))}
        </svg>
    );
}
//получает имя из svg в svg.json
export const getIconMeta = (name) => {
    const item = data.income.find(icon => icon.type === name);

    if (!item) {
        return { displayName: "Неизвестно" };
    }

    return {
        displayName: item.name
    };
};


export function ChangeInIncome({income}) {
    switch (true) {
        case (income > 0):
            return;
        case (income === 0):
            return;
        case(income < 0):
            return;
        default:
            return (<span>Нет данных</span>);

    }

}
