import "../assets/styles/title.css"

export default function Title({title, subtitle}){
    return(<>
        <h3>{title}</h3>
        <h4 className={"page_type"}><strong>{subtitle}</strong></h4>
        </>
    )
}