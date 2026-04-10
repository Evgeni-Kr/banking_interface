import transactions from "../../assets/json/transactions.json"
import "../../assets/styles/transaction/transactionCard.css"
import {useTranslate} from "../translation/useTranslate";
import "../../App.css"
import "../../assets/styles/search.css"

import AppIcon from "../AppIcon";
import Title from "../Title"
import dayjs from "dayjs";

export default function Transactions() {
    return (
        <main>
            <Title title={"Транзакции"} subtitle={"История всех операций"}/>
            <Search/>
            <TransactionHistory/>
        </main>
    )

}

export function TransactionHistory(props) {
    if (!transactions || !transactions.content) {
        return <div className={"transactions"}>Нет транзакций</div>
    }
    const items = transactions.content.slice(0, props.max)
    return (
        <div className={"transactions"}>
            {items.map(tx => (
                <TransactionCard tx={tx}/>
            ))}
        </div>
    );
}

function TransactionCard({tx}) {
    const t = useTranslate();
    return (
        <div className={"transaction"}>
            <div><b>Описание:</b> {tx.description}</div>
            <div><b>Тип:</b> {t(`transaction.type.${tx.type}`)}</div>
            <div><b>Сумма Перевода</b> {tx.amount + " " + tx.currency}</div>
            <div><b>Дата:</b>
                {dayjs(tx.updatedAt).format("D MMM HH:mm")}</div>

        </div>

    )
}

export function Search() {
    const t = useTranslate();
    return (<div className={"search_container"}>
        <input type={"search"} className={"search"}/>
        <div className={"button_container"}>
            <button>
                <AppIcon
                    type={"period"}
                    className={"app_icon"}
                    tag={<rect width={18} height={18} x={3} y={4} rx={2}></rect>}
                />
                <span>{t(`buttons.name.PERIOD`)}</span>
            </button>
            <button>
                <AppIcon
                    type={"filter"}
                className={"app_icon"}/>
                <span>{t(`buttons.name.FILTER`)}</span>
            </button>
            <button>
                <AppIcon
                    type={"export"}
                    className={"app_icon"}
                    tag={<>
                        <polyline points={"7 10 12 15 17 10"}></polyline>
                        <line x1={12} x2={12} y1={15} y2={3}></line>
                    </>
                    }
                />


                <span>{t(`buttons.name.EXPORT`)}</span>
            </button>
        </div>
    </div>);
}