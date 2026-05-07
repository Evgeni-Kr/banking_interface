import {ArrowLeftRight, CreditCard, User} from "lucide-react";

 export default function LeftBar(){
    return(<div className="transfer-main">
        {/* TYPE */}
        <div className="transfer-card">
            <h2>Тип перевода</h2>

            <div className="transfer-types">
                <button className="transfer-type active">
                    <div className="icon-box active">
                        <User size={28} />
                    </div>

                    <span>Физическому лицу</span>
                </button>

                <button className="transfer-type">
                    <div className="icon-box">
                        <ArrowLeftRight size={28} />
                    </div>

                    <span>Между счетами</span>
                </button>

                <button className="transfer-type">
                    <div className="icon-box">
                        <CreditCard size={28} />
                    </div>

                    <span>На карту</span>
                </button>
            </div>
        </div>

        {/* DETAILS */}
        <TransferDetails/>
    </div>)
}

function TransferDetails(){

    return( <div className="transfer-card">
        <h2>Детали перевода</h2>

        <div className="form-group">
            <label>Со счета</label>

            <select>
                <option>
                    Основной счет (125 430.50 ₽)
                </option>
            </select>
        </div>

        <div className="form-group">
            <label>
                Получатель (номер телефона или карты)
            </label>

            <input
                type="text"
                placeholder="+7 (999) 123-45-67"
            />
        </div>

        <div className="form-group">
            <label>Сумма</label>

            <div className="amount-input">
                <input type="number" placeholder="0.00" />
                <span>₽</span>
            </div>
        </div>

        <div className="form-group">
            <label>
                Сообщение (необязательно)
            </label>

            <input
                type="text"
                placeholder="Комментарий к переводу"
            />
        </div>

        <button className="send-btn">
            <ArrowLeftRight size={20} />
            Отправить перевод
        </button>
    </div>)
}