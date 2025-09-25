
import SearchComponent from '../components/Search'
import { CalendarCog, HeartHandshake, LayoutPanelLeft, Warehouse } from 'lucide-react';
import Contacts from '../components/Contacts';
import { useScrollToHash } from '../hooks/useScrollToHash';
import ServicesCard from '../components/ServicesCard';
import TeamCard from '../components/TeamCard';

export default function HomePage ()  {

    useScrollToHash(10);

    return (
        <>
            
            <SearchComponent />

            <div id='services' className='w-full h-auto pb-40 px-5 md:px-20 flex flex-col justify-center items-center bg-c2'>
                <h1 className='text-4xl pb-10 font-black'>
                    Nos Services
                </h1>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>

                    <ServicesCard 
                        title={'Vente et Achat de biens'} 
                        description={'Nous vous accompagnons dans l’achat ou la vente de maisons, appartements, terrains ou locaux professionnels. Estimation juste, diffusion ciblée, négociation stratégique.'} 
                        icon={<LayoutPanelLeft  size={40}/>}
                        index={1}
                    />
                    <ServicesCard 
                        title={'Location'} 
                        description={'Nous proposons des biens à usage résidentiel ou professionnel, avec un accompagnement personnalisé pour locataires et bailleurs.'} 
                        icon={<Warehouse  size={40}/>}
                        index={2}
                    />
                    <ServicesCard 
                        title={'Gestion locative'} 
                        description={'Service complet : rédaction des baux, encaissement des loyers, suivi des entretiens, état des lieux, communication avec les occupants.'} 
                        icon={<CalendarCog  size={40}/>}
                        index={3}
                    />
                    <ServicesCard 
                        title={'Conseil et accompagnement stratégique'} 
                        description={'Étude de projet, valorisation immobilière, mise en relation avec des partenaires juridiques et techniques, marketing de contenu (photo, vidéo, réseaux sociaux).'} 
                        icon={<HeartHandshake  size={40}/>}
                        index={4}
                    />

                </div>

            </div>
            
            <div id='about' className='w-full h-auto pb-40 px-5 md:px-20 flex flex-col justify-center items-center bg-c2'>
                <h1 className='text-4xl pb-10 font-black'>
                    Notre Équipe
                </h1>

                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>

                    <TeamCard 
                        name={'Kevin Mamodaly'} 
                        shortName={'KM'} 
                        job={'Directeur Général et Fondateur'} 
                        description={'Kevin porte la vision ambitieuse d’AIOS Properties : bâtir une agence immobilière fondée sur la transparence, l’exigence et l’humain. Il s’engage pleinement à accompagner chaque projet avec rigueur, responsabilité et une volonté constante d’excellence.'} 
                        index={0} 
                    />
                    <TeamCard 
                        name={'Charishma Mamodaly'} 
                        shortName={'CM'} 
                        job={'Directrice Communication & Marketing'}
                        description={'Charishma valorise chaque projet avec passion et stratégie. Par une communication claire, moderne et impactante, elle renforce la confiance entre AIOS et ses clients, tout en donnant une visibilité forte à chaque bien.'} 
                        index={1} 
                    />
                    <TeamCard 
                        name={'Soafara R.'} 
                        shortName={'SR.'} 
                        job={'Agent Commercial – Zone Sud Antananarivo'} 
                        phone={'+261 32 01 205 13'}
                        description={'À l’écoute et proactive, Soafara place la satisfaction client au cœur de son travail. Elle connaît parfaitement le marché du sud d’Antananarivo et s’engage à trouver les opportunités qui correspondent précisément aux besoins de ses clients.'} 
                        index={2} 
                    />
                    <TeamCard 
                        name={'Davis R.'} 
                        shortName={'DR.'} 
                        job={'Agent Commercial – Zone Nord Antananarivo'} 
                        phone={'+261 32 01 205 11'}
                        description={'Dynamique et déterminé, Davis construit des relations solides avec ses clients dans la zone nord. Son approche personnalisée et son expertise locale lui permettent de concrétiser efficacement chaque projet immobilier.'} 
                        index={3} 
                    />
                    <TeamCard 
                        name={'Eugène R.'} 
                        shortName={'ER.'} 
                        job={'Gestionnaire Locatif'} 
                        phone={'+261 32 01 205 14'}
                        description={'Eugène assure une gestion attentive, rigoureuse et humaine des biens locatifs. Véritable point d’ancrage pour propriétaires et locataires, il garantit un suivi réactif et un service simplifiant la gestion quotidienne.'} 
                        index={4} 
                    />
                    <TeamCard 
                        name={'Mirado R.'} 
                        shortName={'MR.'} 
                        job={'Responsable Administratif et Financier'} 
                        description={'Mirado supervise avec rigueur la gestion administrative et financière de l’agence. Son organisation et sa transparence assurent la solidité et la confiance nécessaires à la pérennité de AIOS Properties.'} 
                        index={5} 
                    />
                    <TeamCard 
                        name={'Nadya F.'} 
                        shortName={'NF.'} 
                        job={'Assistante de Direction'} 
                        phone={'+261 32 01 205 10'}
                        description={'Nadya coordonne avec efficacité les opérations quotidiennes, assurant la fluidité et la réactivité du fonctionnement interne pour soutenir au mieux l’équipe et la direction.'} 
                        index={6} 
                    />

                    
                </div>

                

            </div>
            

            {/*<div className='w-full bg-cover bg-top relative bg-c2' style={{backgroundImage: 'url(/st-16407-187913.jpg)'}}>

                <div className='h-500 w-full absolute -top-20 grid grid-cols-5 inset-0'>
                    <div className='col-span-2'>
                        
                    </div>
                    <div className='col-span-3 rounded-tl-4xl overflow-hidden inset-shadow-sm inset-shadow-c3 bg-c1'>
                    </div>
                </div>
                <div >                    
                    <div className='relative mr-5 ml-5 md:ml-30 md:pl-50  grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-white  text-center z-30'>
                        <div className='h-80 hover:rounded-tr-4xl overflow-hidden col-span-1 relative bg-cover transition-all duration-500 cursor-pointer' style={{backgroundImage: 'url(/pexels-jakubzerdzicki-29091316.jpg)'}}>
                            <div className="py-6 hover:pb-8 absolute flex flex-col justify-between bg-center inset-0 bg-gradient-to-t from-black/25 to-c4/25 hover:bg-blue-500/30 transition-all duration-500 ease-in-out">
                                 <p className='flex justify-center relative text-2xl'>UNE VALEUR SÛR</p>
                                <div className='relative text-lg'>
                                    <p className=''>Une espoir Indescriptible</p>
                                    <p className=''>Une Valeur sûr</p>
                                    <p className=''>Une futur en Vos Main</p>
                                </div>
                            </div>                           
                        </div>
                        <div className='h-80 hover:rounded-tr-4xl overflow-hidden col-span-1 relative bg-cover transition-all duration-500 cursor-pointer' style={{backgroundImage: 'url(/pexels-ketut-subiyanto-4246234.jpg)'}}>
                            <div className="py-6 hover:pb-8 absolute flex flex-col justify-between bg-center inset-0 bg-gradient-to-t from-black/25 to-c4/25 hover:bg-blue-500/30 transition-all duration-500 ease-in-out">
                                 <p className='flex justify-center relative text-2xl font-black'>UNE VALEUR SÛR</p>
                                <div className='relative text-lg'>
                                    <p className=''>Une espoir Indescriptible</p>
                                    <p className=''>Une Valeur sûr</p>
                                    <p className=''>Une futur en Vos Main</p>
                                </div>
                            </div>                           
                        </div>
                        <div className='h-80 relative hidden md:flex lg:hidden'>

                        </div>
                        <div className='h-80 hover:rounded-tr-4xl overflow-hidden col-span-1 relative bg-cover transition-all duration-500 cursor-pointer' style={{backgroundImage: 'url(/pexels-shvets-production-7176026.jpg)'}}>
                            <div className="py-6 hover:pb-8 absolute flex flex-col justify-between bg-center inset-0 bg-gradient-to-t from-black/25 to-c4/25 hover:bg-blue-500/30 transition-all duration-500 ease-in-out">
                                 <p className='flex justify-center relative text-2xl'>UNE VALEUR SÛR</p>
                                <div className='relative text-lg'>
                                    <p className=''>Une espoir Indescriptible</p>
                                    <p className=''>Une Valeur sûr</p>
                                    <p className=''>Une futur en Vos Main</p>
                                </div>
                            </div>                           
                        </div>
                    </div>
                    <div className='w-full h-100 lg:h-150 hidden md:flex relative text-4xl '>                    
                        <div className='w-full h-full bottom-95 lg:bottom-40 flex flex-col justify-between absolute z-20'>
                            <div className='ml-5 h-full rounded-tl-4xl bg-gradient-to-b from-white to-c2'>
                                 <div className='w-80 h-50 px-15 flex justify-center items-center text-center text-xhite'>
                                    Une futur en Vos Main
                                    Une futur en Vos Main
                                </div>
                                <div className='h-40 lg:h-auto flex justify-center items-center'>
                                    <p className='text-lg text-center ml-5 lg:ml-80 mr-50 lg:mr-30 text-black'>Une futur en Vos Main Une futur en Vos MainUne futur en Vos Main Une futur en Vos MainUne futur en Vos Main Une futur en Vos Main</p>
                                </div>
                            </div>                           
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full relative'>
                <div className='h-screen w-full absolute grid grid-cols-5 inset-0 top-0'>
                    
                    <div className='col-span-2 rounded-tl-4xl overflow-hidden inset-shadow-sm inset-shadow-c3'>
                    </div>
                    <div className='col-span-3 bg-cover bg-center' style={{backgroundImage: 'url(/pexels-ketut-subiyanto-4246234.jpg)'}}>
                        
                    </div>
                    <button onClick={getNotes}> click here </button>
                    {notes?.map((item, index) => (
                        <div key={index}>
                            {item.id}/{item.title}
                        </div>
                    ))}
                </div>
            </div>*/}
            <Contacts />
        </>
    );
}