import {translations} from "./translations";
import {useLanguage} from "../../assets/context/LanguageContext";

export function useTranslate(){
const {lang} = useLanguage();

function t(path){
    const keys = path.split(".");
    let result = translations[lang]
    for(let k of keys){
        result = result?.[k];
    }
    return result ?? path;
}
return t;
}