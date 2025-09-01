import { NavLinks } from '../NavLinks/NavLinks'
import './header.css'

export const Header = () => {
    return (
        <nav className='header'>
            <img src="/hoyo-logo.png" alt="logo" />
            <NavLinks />
        </nav>
    )
}