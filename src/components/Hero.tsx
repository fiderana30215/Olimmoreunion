import { useContext } from "react";
import { Phone } from "lucide-react";
import ScrollContext from "../context/ScrollContext";
import { motion } from 'framer-motion';

export default function Hero() {    
    const context = useContext(ScrollContext);
    if (!context) {
        throw new Error("MyComponent must be used within a ScrollProvider");
    }
    const { isScrolled } = context;

    const heroVariants = {
        hidden: { opacity: 0 },
        visible: { 
        opacity: 1,
        transition: { 
            duration: 1,
            staggerChildren: 0.3
        }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.7 }
        }
    };

    return (
        <>           
            <div className="relative w-full h-screen overflow-hidden bg-accent-gold bg-cover bg-top " style={{backgroundImage: 'url(/pexels-tuurt-552470.jpg)'}}>
               
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-full h-full bg-[#000000]  opacity-50 "></div>
                </div>

                <motion.div 
                initial="hidden"
                animate="visible"
                variants={heroVariants}
                 className="w-full h-full flex justify-center items-center">
                    <div className={`title mt-2 mx-10 lg:mx-30 z-20 ${isScrolled ? 'space-y-8' : 'space-y-5'}`}>
                        <div className={`text-3xl lg:text-5xl pt-20 font-black transition-all duration-500 ease-in-out text-white flex justify-center text-center ${isScrolled ? 'opacity-90 translate-y-[-20px] scale-90' : 'opacity-100 translate-y-0 scale-100'}`}>
                             <motion.h1
                                variants={itemVariants}
                             >
                                <span className="text-accent-gold">
                                AIOS PROPERTIES &nbsp;
                                </span>
                                <span >
                                L'immobilier, Autrement
                                </span>
                             </motion.h1>
                        </div>
                        <motion.div variants={itemVariants} className={`font-thin lg:pl-50 text-white transition-all duration-500 ease-in-out text-center md:text-left ${isScrolled ? 'opacity-90' : 'opacity-100'}`}>Chez AIOS Properties, nous défendons une vision exigeante de l’<span className="text-accent-gold">immobilier</span> à Madagascar : celle d’un accompagnement sur mesure, d’un marché mieux structuré, et de projets menés avec rigueur et impact. Parce que chaque bien compte. Et chaque client aussi.</motion.div>
                        <div className="py-3 flex justify-center items-center space-x-4">
                            <motion.a variants={itemVariants} className='py-3 md:py-4 px-5 md:px-8 text-base md:text-xl text-white bg-c0 hover:bg-accent-gold hover:-translate-y-2 rounded-full transition-all duration-300' href='/#services' >Découvrir nos services</motion.a>
                            <motion.a variants={itemVariants}  className='py-2 md:py-4 px-3 md:px-8 text-base md:text-xl flex items-center justify-center hover:bg-white hover:text-accent-gold hover:-translate-y-2 text-white rounded-full outline-3 outline-white transition-all duration-300' href='tel: +261 32 01 205 10' ><Phone size={20} /> &nbsp;Nous contacter</motion.a>
                         </div>
                    </div>
                </motion.div>

                <div className={`
                                w-full h-100 bg-c0/25 scale-110 transition-all duration-500 relative
                                ${isScrolled 
                                    ? '-rotate-3 -top-2 md:-rotate-5 md:-top-1' 
                                    : '-rotate-5 -top-5 md:-rotate-6 md:-top-2'
                                }
                                `}
                >
                </div>
            </div>
        </>
    )
};