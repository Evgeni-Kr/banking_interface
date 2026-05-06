import AppIcon, {ChangeInIncome} from "../AppIcon";
import {useTranslate} from "../translation/useTranslate";
import {ACCOUNT_CONFIG} from "./AccountConfig";
import "../../assets/styles/account/card.css"

export default function AccountCard({account}) {
    const config = ACCOUNT_CONFIG[account.account_type] || ACCOUNT_CONFIG.CURRENT;
    const t = useTranslate();
    return (
        <div
            className={"account_card"}
            style={{ background: config.backgroundColor }}
        >
            <div className={"acc_icons"}>
                <div className="acc_icon">
                    <AppIcon className={"svg_icon"} type={config.icon} tag={config.tag} />
                </div>
                <div className="income_icon">
                    <ChangeInIncome income={5} className={"income_svg"}/>
                </div>
            </div>
            <div className={"account_info"}>
                <span className={"account_type"}>{t(`accounts.type.${account.account_type}`)}</span>
                <span className={"acc_card_balance"}>{account.balance + " " + account.currency}</span>
            </div>
        </div>
    )
}

