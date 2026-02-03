import './MiniLogo.css'

export function MiniLogo({ src}){
    return(
        <div className="miniLogo">
            <img 
            src={src} 
            alt="logo"
            />
        </div>
    )
}