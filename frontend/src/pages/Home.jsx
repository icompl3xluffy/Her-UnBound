import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home(){
    const {user} =useAuth();

    return(
        <main>
            <p className ="welcome"> Welcom back, {user.username}</p>

            <p className="intro"> This is your space to slow down, soften, and become. 
            Take what you need. You are worthy, just as you are. You don't have to earn rest, 
            shrink to fit, or soften your light to make anyone else comfortable. Your skin, your 
            voice, your story, and your roots are not things to fix. 
            They are your power. Some days you'll bloom, and some days you'll just breathe, and both count.
             Be gentle with yourself the way you are with everyone you love. You are allowed to take up space, 
             to heal at your own pace, and to choose yourself again and again. You are whole. 
             You are enough. You are unbound. </p>

            <div className="home-boxes">
                <Link to="/dream-vault" className="home-box vault">
                <h2>Dream Vault</h2>
                <h3>Set your intentions, take tiny actions, and make your soft power moves.</h3>
                <p>Your Dream Vault is a safe place for the dreams you're still growing into. 
                    Write down your goals, wishes, and the big things you're 
                    almost scared to say out loud. Nothing here is too big or too small. 
                    Come back whenever you need a reminder of where you're going and who 
                    you're becoming. Your dreams are safe here, and so are you.</p>
                </Link>

                <Link to="/soul-pages" className="home-box soul">
                <h2>Soul Pages</h2>
                {/* TODO: your description */}
                <p>This is where you can let it all out. Write your thoughts, feelings, 
                    and wins, and the things you're still working through. 
                    No judgment and no rules, only you and your truth, one page at a time.</p>
                </Link>

                <Link to="/bloom" className="home-box bloom">
                <h2>Blooming</h2>
                <p>Watch your flowers grow with every tiny action and journey you finish.</p>
                </Link>
            </div>


        </main>
    );

}