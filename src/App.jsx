import './App.css';
import Menu from "./components/Menu";
import Home from "./components/home/Home";
import Transactions from "./components/transaction/Transaction";
import Account from "./components/account/Account";
import TransferPage from "./components/transfer/TransferPage";
import Settings from "./components/settings/Settings";
import {LanguageProvider} from "./assets/context/LanguageContext";

import {BrowserRouter, Routes, Route} from "react-router-dom";

function App() {
    return (
        <LanguageProvider>
            <BrowserRouter>
                <div id="program-component">
                    <Menu/>

                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/transactions" element={<Transactions/>}/>
                        <Route path="/account" element={<Account/>}/>
                        <Route path="/transfers" element={<TransferPage/>}/>
                        <Route path="/settings" element={<Settings/>}/>
                    </Routes>

                </div>
            </BrowserRouter>
        </LanguageProvider>
    );
}

export default App;