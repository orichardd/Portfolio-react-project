import { Link } from 'react-router'
import './HomePage.css'


export function HomePage(){
    return(
        <>
            <div className = "Main">
                <div className = "content">

                     <div className='topSection'>
                        <Link to = '/about'>
                            <button >About</button>
                        </Link>
                        <Link to = '/projects'>
                            <button>Projects</button>
                        </Link>
                        <Link to = '/contact'>
                            <button>Contact</button>
                        </Link>
                    </div>

                    <div className='middleSection'>
                        <div className='textSection'>
                            <h1>Hi, I'm Richard</h1>
                            <h2>React and Java Developer</h2>

                            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sunt, rerum officia non modi expedita asperiores, debitis ea nobis maiores sed pariatur, repellendus numquam dolores nesciunt. Ipsam neque architecto impedit in.</p>

                            </div>
                        <img src="src/images/punpun.webp" alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}