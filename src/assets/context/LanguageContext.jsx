import {createContext, useContext, useState,} from "react";

const LanguageContext = createContext("ru");

export function LanguageProvider({children, language="ru"}) {
    const [lang, setLang] = useState(language)

    const switchLang = (newLang) => setLang(newLang);

    return (
        <LanguageContext value={{lang, switchLang}}>
        {children}
        </LanguageContext>
        );
    }
    export function useLanguage(){
    return useContext(LanguageContext)
}