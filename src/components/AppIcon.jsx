import data from "../assets/json/svg.json";

//Получает svg из svg.json
export default function AppIcon({
                                    type,
                                    className="",
                                    tag=null } ) {

    const item = data.svgs.find(icon => icon.type === type);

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
            {tag}
            {paths.map((p, i) => (
                <path key={i} d={p}/>
            ))}

        </svg>
    );
}
//получает имя из svg в svg.json
export const getIconMeta = (name) => {
    const item = data.svgs.find(icon => icon.type === name);

    if (!item) {
        return { displayName: "Неизвестно" };
    }

    return {
        displayName: item.name
    };
};


export function ChangeInIncome({income, className}) {
    switch (true) {
        case (income > 0):
            return <AppIcon type={"trending-up"} className={className}/>;
        case (income === 0):
            return;
        case(income < 0):
            return <AppIcon type={"trending-down"} className={className}/>;
        default:
            return (<span>Нет данных</span>);

    }

}
