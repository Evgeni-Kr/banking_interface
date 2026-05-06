import Title from "../Title"
import AccountCard from "./AccountCard";
import AccountDetails from "./AccountDetails";

export default function Account() {

    return(
        <main className={"account_cards"}>
            <Title title={"Счета"} subtitle={"Управление вашими счетами"}/>
           <div className={"accounts"}>
            {accounts.map(acc =>
                <AccountCard account={acc}/>)}
           </div>
            <div className={"accounts_list"}>
                <AccountDetails/>
            </div>
        </main>
    )
}

const accounts = [
    {
        id: 1,
        account_number: 'ACC001',
        user_id: 100,
        balance: 5000.00,
        currency: 'RUB',
        account_type: 'CURRENT',
        status: 'ACTIVE',
        opened_at: new Date('2023-01-15'),
        closed_at: null
    },
    {
        id: 2,
        account_number: 'ACC002',
        user_id: 101,
        balance: 12500.50,
        currency: 'USD',
        account_type: 'SAVINGS',
        status: 'ACTIVE',
        opened_at: new Date('2023-02-20'),
        closed_at: null
    },
    {
        id: 3,
        account_number: 'ACC003',
        user_id: 102,
        balance: 750.25,
        currency: 'EUR',
        account_type: 'CURRENT',
        status: 'FROZEN',
        opened_at: new Date('2023-03-10'),
        closed_at: null
    },
    {
        id: 4,
        account_number: 'ACC004',
        user_id: 103,
        balance: 25000.00,
        currency: 'RUB',
        account_type: 'DEPOSIT',
        status: 'CLOSED',
        opened_at: new Date('2022-11-05'),
        closed_at: new Date('2024-01-20')
    },
    {
        id: 5,
        account_number: 'ACC005',
        user_id: 104,
        balance: 3500.75,
        currency: 'USD',
        account_type: 'SAVINGS',
        status: 'ACTIVE',
        opened_at: new Date('2023-04-01'),
        closed_at: null
    }
];


