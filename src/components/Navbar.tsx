import { useContext, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import ScrollContext from '../context/ScrollContext';

// Removed TypeScript interface and type annotations for plain JS compatibility

const navItems = [
    {label: 'ACCUEIL', href: '/'},
    {label: 'PROPRIÉTÉS', href: '/#search'},
    {label: 'À PROPOS', href: '/#about'}
]

export default function Navbar () {
    const [isMenuOpen, setIsMenuOpen] = useState(false);    
    const context = useContext(ScrollContext);
    if (!context) {
        throw new Error("MyComponent must be used within a ScrollProvider");
    }
    const { isScrolled } = context;

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

   return (
        <nav id='home'>
            <div className={`fixed w-full px-6 flex items-center justify-between transition-all duration-500 ease-in z-50 ${isScrolled ? 'h-15 text-c4 bg-white shadow-2xl/30' : 'h-20 text-c4/60 bg-none shadow-none'}`}>
                <div >
                    <a href="/">
                        <img src={`${isScrolled ? '/icons/logo+name.png' : '/icons/logo.png'}`} alt="" className={`relative transition-all duration-500 ease-in ${isScrolled ? 'mt-0 w-30' : '-left-4 mt-2 md:mt-14 w-60 md:w-70'}`} />
                    </a>
                </div>
                <div>                
                    <div className={`pr-15 space-x-8 hidden lg:flex justify-center items-center text-sm font-thin`}>
                        {navItems.map((item, index) => (
                            <a key={index} href={item.href} className='relative group' >
                                {item.label}
                                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            
                        ))} 
                        
                        <a className='mt-1 py-2 px-6 flex justify-center items-center bg-none hover:border border-c0 hover:bg-accent-gold hover:-translate-y-2 rounded-full transition-all duration-300' href='tel: +261 32 01 205 10' ><Phone size={18} /> &nbsp; CONTACT</a>
                        <a href="/#services" className="relative group">
                            SERVICES
                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    </div>
                    <div className='lg:hidden'>
                        <button
                            className=" text-2xl focus:outline-none"
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                            >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
                <div
                    className={`lg:hidden fixed inset-0 z-50 transform bg-white text-c4 ${
                    isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    } transition-transform duration-300 ease-in-out`}
                >
                    <div className="flex justify-end p-6">
                    <button
                        className="text-2xl focus:outline-none"
                        onClick={closeMenu}
                        aria-label="Close menu"
                    >
                        <X size={24} />
                    </button>
                    </div>
                    <div className={`mx-10 mt-12 space-y-6 flex flex-col  text-base font-thin`}>
                        {navItems.map((item, index) => (
                            <a key={index} href={item.href} onClick={closeMenu} className="relative group">
                                {item.label}
                                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full">
                                </span>
                            </a>
                        ))} 
                            <a href="/#services" onClick={closeMenu} className="relative group">
                                SERVICES
                                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                            </a>
                            <a className='mt-1 py-2 px-6 flex justify-center items-center bg-none border border-c0 hover:bg-accent-gold hover:-translate-y-2 rounded-full transition-all duration-300' href='tel: +261 32 01 205 10' onClick={closeMenu}><Phone size={20} /> &nbsp; CONTACT</a>
                    </div>
                </div>
            </div>
        </nav>
    );
};
