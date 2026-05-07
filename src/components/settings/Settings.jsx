import Title from "../Title";
import "../../assets/styles/settings/settings.css"
import {useState} from "react";
import {useLanguage} from "../../assets/context/LanguageContext";
import {useTranslate} from "../translation/useTranslate";

export default function Settings() {

    const {lang, switchLang} = useLanguage();
    const t = useTranslate();

    const [emailNotif, setEmailNotif] = useState(true);
    const [smsNotif, setSmsNotif] = useState(false);

    return (
        <main className="page">
            <Title title="Settings" subtitle="Profile & security management"/>

            <div className="settings_grid">

                {/* PROFILE */}
                <div className="card">
                    <h3>Profile</h3>

                    <label>Name</label>
                    <input type="text" defaultValue="Ivan Ivanov"/>

                    <label>Email</label>
                    <input type="email" defaultValue="ivan@mail.ru"/>

                    <button className="primary_btn">Save</button>
                </div>

                {/* LANGUAGE */}
                <div className="card">
                    <h3>Language</h3>

                    <select
                        value={lang}
                        onChange={(e)=>switchLang(e.target.value)}
                    >
                        <option value="ru">Русский</option>
                        <option value="en">English</option>
                    </select>
                </div>

                {/* NOTIFICATIONS */}
                <div className="card">
                    <h3>Notifications</h3>

                    <label className="switch">
                        <input
                            type="checkbox"
                            checked={emailNotif}
                            onChange={()=>setEmailNotif(!emailNotif)}
                        />
                        Email notifications
                    </label>

                    <label className="switch">
                        <input
                            type="checkbox"
                            checked={smsNotif}
                            onChange={()=>setSmsNotif(!smsNotif)}
                        />
                        SMS notifications
                    </label>
                </div>

                {/* SECURITY */}
                <div className="card">
                    <h3>Security</h3>

                    <label>New password</label>
                    <input type="password" placeholder="••••••••"/>

                    <label>Repeat password</label>
                    <input type="password" placeholder="••••••••"/>

                    <button className="danger_btn">Change password</button>
                </div>

            </div>
        </main>
    );
}