import {
    Receipt,
    Smartphone,
    Users,
} from "lucide-react";

const recipients = [
    {
        id: 1,
        initials: "IP",
        name: "Иван Петров",
        card: "•••• 4567",
    },
    {
        id: 2,
        initials: "МС",
        name: "Мария Сидорова",
        card: "•••• 8901",
    },
    {
        id: 3,
        initials: "Р",
        name: 'ООО "Ромашка"',
        card: "•••• 2345",
    },
];

const quickActions = [
    {
        id: 1,
        title: "Оплата услуг",
        icon: <Receipt size={20} />,
    },
    {
        id: 2,
        title: "Пополнение телефона",
        icon: <Smartphone size={20} />,
    },
];

const limits = [
    {
        id: 1,
        period: "За сутки",
        current: "15 000",
        max: "100 000",
        percent: 15,
    },
    {
        id: 2,
        period: "За месяц",
        current: "145 000",
        max: "500 000",
        percent: 30,
    },
];

export default function RightBar() {
    return (
        <div className="transfer-sidebar">
            {/* RECENT */}
            <div className="sidebar-card">
                <div className="sidebar-title">
                    <h3>Недавние получатели</h3>
                    <Users size={20} />
                </div>

                {recipients.map((recipient) => (
                    <div
                        className="recipient"
                        key={recipient.id}
                    >
                        <div className="avatar">
                            {recipient.initials}
                        </div>

                        <div>
                            <h4>{recipient.name}</h4>
                            <p>{recipient.card}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ACTIONS */}
            <div className="sidebar-card">
                <h3>Быстрые действия</h3>

                {quickActions.map((action) => (
                    <button
                        className="action-btn"
                        key={action.id}
                    >
                        {action.icon}
                        {action.title}
                    </button>
                ))}
            </div>

            {/* LIMITS */}
            <div className="limits-card">
                <h3>Лимиты переводов</h3>

                {limits.map((limit) => (
                    <div
                        className="limit-item"
                        key={limit.id}
                    >
                        <div className="limit-top">
                            <span>{limit.period}:</span>

                            <span>
                {limit.current} / {limit.max} ₽
              </span>
                        </div>

                        <div className="progress">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${limit.percent}%`,
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}