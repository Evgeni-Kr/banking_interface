import "../../assets/styles/account/details.css"

export default function AccountDetails(){

    return(
        <table className={"account_details"}>
            <caption>{"Детали счетов"}</caption>
            <thead>
            <tr>
                <th>{"Счёт"}</th>
                <th>{"Тип"}</th>
                <th>{"Валюта"}</th>
                <th>{"Баланс"}</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td>Checking</td>
                <td>Расчетный</td>
                <td>USD</td>
                <td>1,234.56</td>
            </tr>
            <tr>
                <td>Savings</td>
                <td>Сберегательный</td>
                <td>EUR</td>
                <td>5,678.90</td>
            </tr>
            </tbody>

        </table>
    )
}