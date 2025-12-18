export default function Container({children, title, description, open, close}){
    if(open){
        return(
            <div className="children">
                <h2>{title}</h2>
                <p>{description}</p>
                {children}
            </div>
        )
    }else{
        return null
    }
}