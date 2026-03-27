import transactions from "../assets/json/transactions.json"
import "../assets/styles/transaction/transaction.css"
export default function Transactions() {

}

export function TransactionHistory(props) {
    if (!transactions || !transactions.content) {
        return <div className={"transactions"}>Нет транзакций</div>
    }
    const items = transactions.content.slice(0, props.max)
    return (
        <div className={"transactions"}>
            {items.map(tx => (
                <Transaction tx={tx} />
            ))}
        </div>
    );
}
function Transaction({tx}){
    const transaction = changeTransactionLanguage(tx)
    return(
        <div className={"transaction"}>
            <div><b>Описание:</b> {tx.description}</div>
            <div><b>Тип:</b> {tx.type}</div>
            <div><b>Сумма Перевода</b> {tx.amount+" ₽"}</div>
            <div><b>Дата:</b> {new Date(tx.createdAt).toLocaleString()}</div>

        </div>

    )
}

function changeTransactionLanguage({transaction, language}){

}