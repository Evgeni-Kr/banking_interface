import "../assets/styles/home/balance.css"
import "../assets/styles/home/income.css"
import "../assets/styles/home/accounts.css"
import "../assets/styles/home/transactions.css"
import "../App.css"
import {TransactionHistory} from "./Transaction";
import AppIcon, { getIconMeta, ChangeInIncome } from "../components/AppIcon";

export default function Home() {
    return (
        <div className={"homePage"}>
            <h3>Добро пожаловать!</h3>
            <h4><strong className={"page_type"}>Обзор ваших финансов</strong></h4>
            <section className={"balance"}>
                <Balance
                    className={"total_balance"}
                    title={'Общий баланс'}
                    description={"На всех счетах"}
                />
            </section>
            <section className={"income"}>
                <Income type={"income"} amount={92450}/>
                <Income type={"expense"} amount={-45600}/>
                <Income type={"savings"} amount={67400}/>
            </section>
            <h4>Мои счета</h4>
            <section className={"my_accounts"}>
                <Balance
                    className={"total_balance accounts acc1"}
                    title={"Основной счёт"}/>
                <Balance
                    className={"total_balance accounts acc2"}
                    title={"Сберегательный счёт"}
                />
                <Balance
                    className={"total_balance accounts acc3"}
                    title={"Кредитная карта"}
                />
            </section>
            <h4>Последние транзакции</h4>
            <section className={"last_transaction"}>
            <Transactions/>
            </section>
        </div>
    );
}

function Balance(props) {
    return (<div className={props.className}>

        <span className={"totalBalance"}>
            <AppIcon name={"wallet"} type={"wallet"}></AppIcon>
            {props.title}
            <ChangeInIncome income={5}/>
        </span>
        <br/>
        <span className={"total_sum"}>{"199 030,50".concat(" ₽")}</span>
        <br/>
        <span className={"description"}>{props.description}</span>
    </div>);
}

function Income({type, amount }) {

    const { displayName } = getIconMeta(type);

    const monthlyTypes = ["income", "expense"];
    const target = monthlyTypes.includes(type) ? "За месяц" : "Цель";

    return(
        <div className={"income_expense"}>
            <div className={"income_header"}>

                <div className={`svg-container ${type}`}>
                    <AppIcon name={type}/>
                </div>

                <span className={"target"}>{target}</span>
            </div>

            <span className={"amount"}>{amount}</span>
            <span className={"type"}>{displayName}</span>
        </div>
    )
}

function Transactions(){

    return(
       <TransactionHistory max={5}/>
    )
}
