export default function Footer() {    

    return (
        <>           
            <div className="w-full h- relative overflow-hidden bg-c4">
                <div className="w-full h-full px-5 md:px-20 py-15 grid grid-cols-2 md:grid-cols-9 gap-5 text-white z-40">
                    <div className="w-ful h-full pb-5 md:pb-0 col-span-2 relative">
                        <img src="/icons/logo.png" alt="" className="max-w-60 min-w-60 h-auto -top-20 -left-12 absolute"/>
                        <div className="mt-30 text-lg">
                            <span className="text-c0 text-xl font-black">L'immobilier, Autrement  </span>
                            <br /><br />Nous accompagnons vos projets immobiliers à Madagascar avec expertise et proximité.
                        </div> 
                    </div>

                    <div className="w-ful h-full space-y-2 md:space-y-8 col-span-1 md:col-span-2">
                        <div className="text-lg font-black ">
                            Nos Services
                        </div>
                        <div className="space-y-4">
                            <div>
                                <a href="#" className='relative group' >
                                Vente et Achat de biens
                                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                            <div>
                                <a href="#" className='relative group' >
                                    Location
                                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                            <div>
                                <a href="#" className='relative group' >
                                    Gestion locative
                                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                            <div>
                                <a href="#" className='relative group' >
                                    Conseil et accompagnement stratégique
                                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                        </div>
                    </div>

                     <div className="w-ful h-full space-y-2 md:space-y-8 col-span-1 md:col-span-2">
                        <div className="text-lg font-black ">
                            Zones d'intervention
                        </div>
                        <div className="space-y-4">
                            <div><a href="#">Tananarive</a></div>
                            <div><a href="#">Antsiranana</a></div>
                            <div><a href="#">Nosy be</a></div>
                            <div><a href="#">Fianarantsoa</a></div>
                            <div><a href="#">Majunga</a></div>
                            <div><a href="#">Tamatave</a></div>
                            <div><a href="#">Toliara</a></div>
                        </div>
                    </div>

                    <div className="w-ful h-full space-y-2 md:space-y-8 col-span-1 md:col-span-2">
                        <div className="text-lg font-black ">
                            Informations
                        </div>
                        <div className="space-y-4 ">
                            <div>
                                <a href="#about" className='relative group' >Notre équipe<span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                            <div>
                                <a href="#contact" className='relative group' >Contact<span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                            <div>
                                <a href="#" className='relative group' >Mentions légales<span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                            <div>
                                <a href="#" className='relative group' >Politique de confidentialité<span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#BB6F58] transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="w-full h-20 px-5 md:px-20">
                    <div className="w-full h-full border-t-1 border-c2/30 text-xs text-white font-extralight">
                        2025 © AIOS PROPERTIES. Tous droits réservés. Designed & developed by <b>Connect Talent </b>
                    </div>
                </div>
                {/*<div className='w-full h-100 bg-blue-300/25 scale-110 transition-all duration-500 absolute -rotate-3 -top-15 z-20'>
                </div>*/}

            </div>
        </>
    )
};