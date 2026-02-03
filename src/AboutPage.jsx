import { MiniLogo } from './components/MiniLogo'
import './AboutPage.css'

export function About(){
    return (
        <>
            <div className = "Main"> 
                <div className = "content">
                    <div className = "text">
                        <h1>
                            About me
                        </h1>
                        <div className = "formation">
                            <h2>Formation</h2>
                            <div className = 'formationTitle'>
                                <MiniLogo src = 'src/images/ifrsLogo.png' />
                                <h3>Federal Institute of Science and Technology of Rio Grande do Sul</h3>
                            </div>
                            <p>High School Integrated with IT Technical Course</p>
                            <div className = 'formationTitle'>
                                <MiniLogo src = 'src/images/senacLogo.webp' />
                                <h3>System Developing - SenacRS</h3>
                            </div>
                            <p>Technical course focused on the job market and practical learning</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}