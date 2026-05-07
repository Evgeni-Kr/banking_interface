// TransferPage.jsx
import "../../assets/styles/transfer/transfer.css"

import LeftBar from "./LeftBar";
import RightBar from "./RightBar";
import Title from "../Title";


export default function TransferPage() {
    return (
        <main className="transfer-page">
            <Title title={"Переводы"} subtitle={"Отправляйте и получайте деньги"}/>
            <div className="transfer-layout">
                {/* LEFT */}
                <LeftBar/>

                {/* RIGHT */}
                <RightBar/>
            </div>
        </main>
    );
}

