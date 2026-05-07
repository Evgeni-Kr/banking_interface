// TransferPage.jsx

import {
    User,
    ArrowLeftRight,
    CreditCard,
    Users,
    Receipt,
    Smartphone,
} from "lucide-react";

import "./transfer.css";

export default function TransferPage() {
    return (
        <div className="transfer-page">
            <div className="transfer-header">
                <h1>Переводы</h1>
                <p>Отправляйте и получайте деньги</p>
            </div>

            <div className="transfer-layout">
                {/* LEFT */}
                <div className="transfer-main">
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
                    <div className="transfer-card">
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
                    </div>
                </div>

                {/* RIGHT */}
                <div className="transfer-sidebar">
                    {/* RECENT */}
                    <div className="sidebar-card">
                        <div className="sidebar-title">
                            <h3>Недавние получатели</h3>
                            <Users size={20} />
                        </div>

                        <div className="recipient">
                            <div className="avatar">IP</div>

                            <div>
                                <h4>Иван Петров</h4>
                                <p>•••• 4567</p>
                            </div>
                        </div>

                        <div className="recipient">
                            <div className="avatar">МС</div>

                            <div>
                                <h4>Мария Сидорова</h4>
                                <p>•••• 8901</p>
                            </div>
                        </div>

                        <div className="recipient">
                            <div className="avatar">Р</div>

                            <div>
                                <h4>ООО \"Ромашка\"</h4>
                                <p>•••• 2345</p>
                            </div>
                        </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="sidebar-card">
                        <h3>Быстрые действия</h3>

                        <button className="action-btn">
                            <Receipt size={20} />
                            Оплата услуг
                        </button>

                        <button className="action-btn">
                            <Smartphone size={20} />
                            Пополнение телефона
                        </button>
                    </div>

                    {/* LIMITS */}
                    <div className="limits-card">
                        <h3>Лимиты переводов</h3>

                        <div className="limit-item">
                            <div className="limit-top">
                                <span>За сутки:</span>
                                <span>15 000 / 100 000 ₽</span>
                            </div>

                            <div className="progress">
                                <div
                                    className="progress-fill"
                                    style={{ width: "15%" }}
                                />
                            </div>
                        </div>

                        <div className="limit-item">
                            <div className="limit-top">
                                <span>За месяц:</span>
                                <span>145 000 / 500 000 ₽</span>
                            </div>

                            <div className="progress">
                                <div
                                    className="progress-fill"
                                    style={{ width: "30%" }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}