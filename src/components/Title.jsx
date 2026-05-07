import "../assets/styles/title.css"

export default function Title({ title, subtitle }) {
    return (
        <div className="page_title">
            <h1 className="page_title_main">{title}</h1>
            <p className="page_title_sub">{subtitle}</p>
        </div>
    )
}