import './App.css';
import './components/Menu'
import './assets/context/LanguageContext'
import Menu from "./components/Menu";
import Home from "./components/home/Home"
import Transactions from "./components/transaction/Transaction";
import {LanguageProvider} from "./assets/context/LanguageContext";

function App() {
    return (
        <LanguageProvider>
            <div id={"program-component"}>
                <Menu/>
               {/* <Home/>*/}
                <Transactions/>
            </div>
        </LanguageProvider>
    );
}

export default App;
