import { useEffect, useState, type ReactNode, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { supabase } from '../utils/supabase/client';
import { ChartCandlestick, HousePlus, MapPinHouse, NotebookTabs, UserRound, Warehouse, Video, ChevronLeft, ChevronRight } from 'lucide-react';
import { Pagination, Navigation } from 'swiper/modules';
import { useScrollToHash } from '../hooks/useScrollToHash';

type Property = {
  aboutAgent: ReactNode;
  id: string;
  type: string;
  zone: string;
  budget: number;
  display_p?: boolean;
  transaction: string;
  description: number;
  images: string[];
  videos: string[];
  latitude: string;
  longitude: string;
  featured: boolean;
}

const PropertyPages = () => {
    const { id } = useParams<{ id: string }>();
    const [property, setProperty] = useState<Property>();
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'videos' | 'images'>('videos');
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    useScrollToHash(10);

    useEffect(() => {
        async function fetchProperty() {
            const { data, error } = await supabase
                .from("properties")
                .select("*")
                .eq("id", id)
                .single();

            if (error) {
                console.error("Error fetching property:", error.message);
            } else {
                setProperty(data);
                console.log("Données de la propriété:", data);
                // Debug: Vérifier les vidéos
                if (data?.videos) {
                    console.log("Toutes les vidéos:", data.videos);
                    console.log("Nombre de vidéos:", data.videos.length);
                    data.videos.forEach((video: any, index: number) => {
                        console.log(`Vidéo ${index + 1}:`, video);
                    });
                }
            }
            setLoading(false);
        }

        fetchProperty();
    }, [id]);

    // Debug: Log de la vidéo actuelle
    useEffect(() => {
        if (property?.videos && property.videos.length > 0) {
            console.log(`Affichage de la vidéo ${currentVideoIndex + 1}/${property.videos.length}`);
            console.log("URL de la vidéo actuelle:", property.videos[currentVideoIndex]);
        }
    }, [currentVideoIndex, property]);

    // Initialiser les références vidéo quand la propriété change
    useEffect(() => {
        if (property?.videos) {
            videoRefs.current = new Array(property.videos.length).fill(null);
        }
    }, [property]);

    // Gestion de la lecture automatique
    useEffect(() => {
        if (activeTab === 'videos' && property?.videos && property.videos.length > 0) {
            const currentVideo = videoRefs.current[currentVideoIndex];
            if (currentVideo) {
                // Pause toutes les autres vidéos
                videoRefs.current.forEach((video, index) => {
                    if (video && index !== currentVideoIndex) {
                        video.pause();
                    }
                });

                // Jouer la vidéo actuelle
                currentVideo.play().catch(error => {
                    console.log("La lecture automatique a été bloquée:", error);
                });
            }
        }
    }, [currentVideoIndex, activeTab, property]);

    const nextVideo = () => {
        if (property?.videos && currentVideoIndex < property.videos.length - 1) {
            console.log(`Passage à la vidéo suivante: ${currentVideoIndex + 1} -> ${currentVideoIndex + 2}`);
            setCurrentVideoIndex(currentVideoIndex + 1);
        }
    };

    const prevVideo = () => {
        if (currentVideoIndex > 0) {
            console.log(`Passage à la vidéo précédente: ${currentVideoIndex + 1} -> ${currentVideoIndex}`);
            setCurrentVideoIndex(currentVideoIndex - 1);
        }
    };

    const goToVideo = (index: number) => {
        console.log(`Saut à la vidéo ${index + 1}`);
        setCurrentVideoIndex(index);
    };

    // Reset de l'index vidéo quand on change de propriété
    useEffect(() => {
        setCurrentVideoIndex(0);
    }, [property?.id]);

    if (loading) {
        return (
            <div id='details' className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        )
    }

    if (!property) {
        return <p className="text-center mt-10 text-red-500">Propriété non trouvée</p>;
    }

    return (
        <>
            <div id='details' className='w-full h-auto mt-25 px-5 md:px-20 grid grid-cols-1 md:grid-cols-5 bg-white'>
                <div className='w-full h-full my-10 col-span-1 md:col-span-3 space-y-10'>
                    <h1 className='text-3xl text-dark-gray font-bold mb-2'>
                        Galerie média de la propriété
                    </h1>
                    <p className="text-base text-gray-600 mb-6">
                        Découvrez en images et vidéos tous les détails de cette propriété.
                    </p>
                    
                    {/* Navigation des onglets */}
                    <div className="flex border-b border-gray-200">
                        <button
                            className={`px-4 py-2 font-medium flex items-center ${activeTab === 'videos' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('videos')}
                        >
                            <Video className="w-5 h-5 mr-2" />
                            Vidéos ({property.videos?.length || 0})
                        </button>
                        <button
                            className={`px-4 py-2 font-medium flex items-center ${activeTab === 'images' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('images')}
                        >
                            <Warehouse className="w-5 h-5 mr-2" />
                            Images ({property.images?.length || 0})
                        </button>
                    </div>

                    <div className='h-120 rounded-3xl overflow-hidden'>
                        {activeTab === 'videos' ? (
                            <div className="relative">
                                {property.videos && property.videos.length > 0 ? (
                                    <>
                                        {/* Vidéo principale */}
                                        <div className="bg-black rounded-xl overflow-hidden relative">
                                            <video
                                                key={`video-${currentVideoIndex}-${property.videos[currentVideoIndex]}`}
                                                ref={el => {
                                                    videoRefs.current[currentVideoIndex] = el;
                                                }}
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                className="w-full h-auto max-h-96"
                                                poster={property.images?.[0] || ''}
                                                onLoadStart={() => {
                                                    console.log("Début du chargement de la vidéo:", property.videos[currentVideoIndex]);
                                                }}
                                                onError={(e) => {
                                                    console.error("Erreur de chargement vidéo:", e);
                                                    console.error("URL problématique:", property.videos[currentVideoIndex]);
                                                }}
                                            >
                                                <source src={property.videos[currentVideoIndex]} type="video/mp4" />
                                                Votre navigateur ne supporte pas la lecture de vidéos.
                                            </video>

                                            {/* Boutons de navigation - seulement si plus d'une vidéo */}
                                            {property.videos.length > 1 && (
                                                <>
                                                    <button
                                                        onClick={prevVideo}
                                                        disabled={currentVideoIndex === 0}
                                                        className={`absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-all duration-200 z-10 ${
                                                            currentVideoIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'
                                                        }`}
                                                    >
                                                        <ChevronLeft className="w-6 h-6" />
                                                    </button>
                                                    <button
                                                        onClick={nextVideo}
                                                        disabled={currentVideoIndex === property.videos.length - 1}
                                                        className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-all duration-200 z-10 ${
                                                            currentVideoIndex === property.videos.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'
                                                        }`}
                                                    >
                                                        <ChevronRight className="w-6 h-6" />
                                                    </button>

                                                    {/* Indicateur de position */}
                                                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 px-3 py-1 rounded-full text-white text-sm z-10">
                                                        {currentVideoIndex + 1} / {property.videos.length}
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                        {/* Miniatures des vidéos - seulement si plus d'une vidéo */}
                                        {property.videos.length > 1 && (
                                            <div className="mt-4 flex space-x-2 overflow-x-auto pb-2">
                                                {property.videos.map((video, idx) => (
                                                    <button
                                                        key={`thumbnail-${idx}-${video}`}
                                                        onClick={() => goToVideo(idx)}
                                                        className={`flex-shrink-0 w-20 h-14 bg-gray-800 rounded-lg overflow-hidden border-2 transition-all duration-200 relative ${
                                                            idx === currentVideoIndex 
                                                                ? 'border-blue-500 scale-105' 
                                                                : 'border-gray-600 hover:border-blue-300'
                                                        }`}
                                                    >
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <Video className="w-6 h-6 text-white" />
                                                        </div>
                                                        <div className="absolute bottom-0 right-0 bg-black bg-opacity-70 text-white text-xs px-1 rounded">
                                                            {idx + 1}
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-96 text-gray-400 text-center px-4">
                                        <Video className="w-16 h-16 mb-4" />
                                        <span className="text-lg font-semibold mb-2">Aucune vidéo disponible pour cette propriété.</span>
                                        <span className="text-base">Nous mettrons à jour les vidéos dès qu'elles seront disponibles.</span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Swiper
                                pagination={{
                                    clickable: true,
                                }}
                                navigation={true}
                                modules={[Pagination, Navigation]}
                                className="mySwiper"
                            >
                                {property.images && property.images.length > 0 ? (
                                    property.images.map((img, idx) => (
                                        <SwiperSlide key={`image-${idx}-${img}`}>
                                            <img
                                                src={`${img}`}
                                                loading="lazy"
                                                alt={`Property image ${idx + 1}`}                                            
                                                className="w-full h-auto object-cover select-none pointer-events-none" 
                                                onContextMenu={(e) => e.preventDefault()}
                                            />
                                        </SwiperSlide>
                                    ))
                                ) : (
                                    <SwiperSlide>
                                        <div className="flex flex-col items-center justify-center h-96 text-gray-400 text-center px-4">
                                            <span className="text-lg font-semibold mb-2">Aucune image disponible pour cette propriété.</span>
                                            <span className="text-base">Nous mettrons à jour les photos dès qu'elles seront disponibles. Merci de votre compréhension.</span>
                                        </div>
                                    </SwiperSlide>
                                )}
                            </Swiper>
                        )}
                    </div>
                </div>
                <div className='w-full h-full md:pl-10 col-span-1 md:col-span-2'>
                    <div className='w-full h-full my-10 space-y-3'>
                        <h1 className='text-3xl border-b-2 border-c0 text-accent-gold font-bold mb-6'>Détails de la propriété</h1>

                        <div className='mb-4'>
                            <div className='text-lg font-semibold text-gray-700 flex items-center'>
                                <Warehouse className='mr-3' />
                                Type de propriété
                            </div>
                            <div className='ml-8 text-base text-gray-600'>{property.type}</div>
                        </div>

                        <div className='mb-4'>
                            <div className='text-lg font-semibold text-gray-700 flex items-center'>
                                <MapPinHouse className='mr-3' />
                                Zone
                            </div>
                            <div className='ml-8 text-base text-gray-600'>{property.zone}</div>
                        </div>

                        {property.display_p && (
                            <div className='mb-4'>
                                <div className='text-lg font-semibold text-gray-700 flex items-center'>
                                    <ChartCandlestick className='mr-3' />
                                    Budget
                                </div>
                                <div className='ml-8 text-base text-gray-600'>{property.budget} Ar</div>
                            </div>
                        )}

                        <div className='mb-4'>
                            <div className='text-lg font-semibold text-gray-700 flex items-center'>
                                <HousePlus className='mr-3' />
                                Transaction
                            </div>
                            <div className='ml-8 text-base text-gray-600'>{property.transaction}</div>
                        </div>

                        <div className='mb-4'>
                            <div className='text-lg font-semibold text-gray-700 flex items-center'>
                                <NotebookTabs className='mr-3' />
                                Description
                            </div>
                            <div className='ml-8 text-base text-gray-600'>{property.description}</div>
                        </div>
                        
                        <div className='mb-4'>
                            <div className='text-lg font-semibold text-gray-700 flex items-center'>
                                <UserRound className='mr-3' />
                                Agent
                            </div>
                            <div className='ml-8 text-base text-gray-600'>{property.aboutAgent}</div>
                        </div>

                        <div className='mt-8'>
                            <a href="/#contact">
                                <button type="submit" className="w-full py-2 rounded-xl bg-c0 hover:ring-accent-gold hover:bg-accent-gold hover:-translate-y-2 text-center text-white text-lg transition-all duration-300 cursor-pointer">
                                    Nous Contacter
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PropertyPages;