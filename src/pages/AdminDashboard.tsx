import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase/client';
import EditPropertyModal from '../components/EditPropertyModal';
import { Bell, Home, LayoutPanelLeft, Plus, SquarePen, Trash2, MapPin, User, Building2, CheckCircle, XCircle, Video } from 'lucide-react';
import LogoutButton from '../components/LogoutButton';
import { useScrollToHash } from '../hooks/useScrollToHash';

type Property = {
  id: string;
  type: string;
  zone: string;
  budget: number;
  display_p?: boolean;
  transaction: string;
  description: string;
  images: string[];
  videos: string[];
  aboutOwner: string;
  aboutAgent: string;
  status: string;
  created_by?: string;
};

const Rooms: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [editProperty, setEditProperty] = useState<Property | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [loadingAddImg, setLoadingAddImg] = useState(false);
  const [loadingAddVideo, setLoadingAddVideo] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedMediaType, setSelectedMediaType] = useState<'image' | 'video' | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isOnline, setIsOnline] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  useScrollToHash(10);

  // Récupérer l'ID de l'utilisateur connecté
  useEffect(() => {
    const getUserId = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    
    getUserId();
  }, []);

  // Vérifier l'état de la connexion
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Fonction avec mécanisme de réessai
  const retryOperation = async (operation: () => Promise<any>, retries = 3, delay = 1000): Promise<any> => {
    try {
      return await operation();
    } catch (error) {
      if (retries > 0) {
        await new Promise(resolve => setTimeout(resolve, delay));
        return retryOperation(operation, retries - 1, delay * 2);
      }
      throw error;
    }
  };

  const fetchProperty = async () => {
    try {
      await retryOperation(async () => {
        const { data, error } = await supabase
          .from('properties')
          .select('*')
          .order("created_at", { ascending: false });
        
        if (error) {
          console.error('Supabase error:', error);
          throw error;
        }
        
        if (data) setProperties(data);
      });
    } catch (error) {
      console.error('Failed to fetch properties:', error);
    }
  };

  useEffect(() => {
    fetchProperty();

    const intervalId = setInterval(() => {
      if (isOnline) {
        fetchProperty();
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, [isOnline]);

  const handleDisplayPriceChange = async (id: string, display_p: boolean) => {
    try {
      const { error } = await supabase
        .from("properties")
        .update({ display_p })
        .eq("id", id);

      if (error) {
        alert("Erreur lors de la mise à jour de l'affichage du prix");
        console.error(error);
      } 
    } catch (error) {
      console.error('Error updating display price:', error);
    }
  };

  const uploadFile = async (file: File, type: 'image' | 'video') => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
    const folder ='property-images';
    const filePath = `public/${fileName}`;

    if (type === 'video' && file.size > 50 * 1024 * 1024) {
      throw new Error("La taille de la vidéo ne doit pas dépasser 50MB");
    }

    const { error } = await supabase.storage
      .from(folder)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Erreur détaillée:', error);
      if (error.message.includes('bucket')) {
        throw new Error("Le bucket de stockage n'existe pas ou n'est pas accessible");
      } else if (error.message.includes('size')) {
        throw new Error("Le fichier est trop volumineux");
      } else {
        throw error;
      }
    }

    const { data } = supabase.storage.from(folder).getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer cette propriété ?")) return;

    try {
      await supabase.from('properties').delete().eq('id', id);
      fetchProperty();
    } catch (error) {
      console.error('Error deleting property:', error);
    }
  };

  const handleStatusChange = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'vendu' ? 'disponible' : 'vendu';
    
    try {
      const { error } = await supabase
        .from('properties')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) {
        console.error('Erreur lors de la mise à jour du statut:', error);
        alert('Erreur lors de la mise à jour du statut');
        return;
      }

      setHighlightId(id);
      fetchProperty();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la mise à jour du statut');
    }
  };

  async function handleImgDelete(propertyId: string, index: number, type: 'image' | 'video') {
    if (!confirm("Supprimer ce média ?")) return;
    
    try {
      const property = properties.find(p => p.id === propertyId);
      if (!property) return;
      
      if (type === 'image') {
        if (!property.images || index < 0 || index >= property.images.length) return;
        const updatedImages = property.images.filter((_, i) => i !== index);
        
        const { error } = await supabase
          .from('properties')
          .update({ images: updatedImages })
          .eq('id', propertyId);
          
        if (error) throw error;
        
        setHighlightId(propertyId);
        fetchProperty();
      } else {
        if (!property.videos || index < 0 || index >= property.videos.length) return;
        const updatedVideos = property.videos.filter((_, i) => i !== index);
        
        const { error } = await supabase
          .from('properties')
          .update({ videos: updatedVideos })
          .eq('id', propertyId);
          
        if (error) throw error;
        
        setHighlightId(propertyId);
        fetchProperty();
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du média:', error);
      alert('Erreur lors de la suppression du média');
    }
  }

  async function addMedia(id: string, type: 'image' | 'video'): Promise<void> {
    if (type === 'image') {
      setLoadingAddImg(true);
    } else {
      setLoadingAddVideo(true);
    }
    
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = type === 'image' ? 'image/*' : 'video/*';
    fileInput.multiple = false;

    fileInput.onchange = async (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;

      if (type === 'video' && !file.type.includes('video')) {
        alert('Veuillez sélectionner un fichier vidéo valide');
        setLoadingAddVideo(false);
        return;
      } else if (type === 'image' && !file.type.includes('image')) {
        alert('Veuillez sélectionner un fichier image valide');
        setLoadingAddImg(false);
        return;
      }

      try {
        // Progression différenciée selon le type de fichier
        if (type === 'video') {
          // Pour les vidéos : progression rapide jusqu'à 60%, puis plus lente
          setUploadProgress(45); // Démarrage rapide à 45%
          setTimeout(() => setUploadProgress(60), 200); // Rapide jusqu'à 60%
        } else {
          // Pour les images : progression normale
          setUploadProgress(10);
        }
        
        const publicUrl = await uploadFile(file, type);
        
        if (type === 'video') {
          setUploadProgress(80); // Progression plus mesurée après l'upload
        } else {
          setUploadProgress(70);
        }
        
        const property = properties.find(p => p.id === id);
        if (!property) return;
        
        if (type === 'image') {
          const updatedImages = [...(property.images || []), publicUrl];
          const { error } = await supabase
            .from('properties')
            .update({ images: updatedImages })
            .eq('id', id);
            
          if (error) throw error;
        } else {
          const updatedVideos = [...(property.videos || []), publicUrl];
          const { error } = await supabase
            .from('properties')
            .update({ videos: updatedVideos })
            .eq('id', id);
            
          if (error) throw error;
        }
        
        setUploadProgress(100);
        setTimeout(() => setUploadProgress(0), 1000);
        
        fetchProperty();
        setHighlightId(id);
      } catch (error: any) {
        console.error('Erreur détaillée:', error);
        alert(`Erreur lors de l'upload: ${error.message || 'Vérifiez la console pour plus de détails'}`);
        setUploadProgress(0);
      } finally {
        if (type === 'image') {
          setLoadingAddImg(false);
        } else {
          setLoadingAddVideo(false);
        }
      }
    };

    fileInput.click();
  }

  function addProperty() {
    setEditProperty({
      id: '',
      type: '',
      zone: '',
      budget: 0,
      transaction: '',
      description: '',
      images: [],
      videos: [],
      aboutOwner: '',
      aboutAgent: '',
      status: 'disponible',
      created_by: userId || undefined,
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-blue-100">
      {/* Header Navigation */}
      <div className="bg-white shadow-xl border-b border-gray-200 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex space-x-6">
              <a href="#" className="relative group flex items-center px-8 py-3 text-white bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                <LayoutPanelLeft className="w-5 h-5 mr-3" />
                <span>Gestion des Propriétés</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
              </a>
              <a href="/admin/messages#messages" className="relative group flex items-center px-8 py-3 text-gray-700 hover:text-white hover:bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105">
                <Bell className="w-5 h-5 mr-3" />
                <span>Messages</span>
                <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </a>
            </div>
            <LogoutButton />
          </div>
        </div>
      </div>

      {/* Barre de progression globale */}
      {uploadProgress > 0 && (
        <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
          <div 
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          ></div>
        </div>
      )}

      {/* Indicateur de connexion */}
      {!isOnline && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          ❌ Hors ligne - Vérifiez votre connexion
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Header Section */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 px-10 py-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-blue-700/20 backdrop-blur-sm"></div>
            <div className="relative z-10 flex justify-between items-center">
              <div>
                <h1 id="dashboard" className="text-4xl font-bold text-white mb-3 tracking-tight">
                 Administration Immobilière
                </h1>
                <p className="text-blue-100 text-lg">Tableau de bord admin AIOS</p>
                <div className="mt-4 flex items-center space-x-6 text-white/80">
                  <div className="flex items-center">
                    <Building2 className="w-5 h-5 mr-2" />
                    <span className="font-medium">{properties.length} Propriétés</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={addProperty}
                className="flex items-center px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-gray-50 hover:scale-110 transform transition-all duration-300 shadow-2xl hover:shadow-3xl group"
              >
                <Home className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                Nouvelle Propriété
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </button>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="p-10">
            {properties.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {properties.map((property) => (
                  <div 
                    key={property.id}
                    className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 hover:border-blue-300 hover:scale-105 transform ${
                      property.id === highlightId 
                        ? "ring-4 ring-blue-500 ring-opacity-50 shadow-2xl scale-105" 
                        : ""
                    }`}
                  >
                    {/* Property Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white relative overflow-hidden">
                      <div className="absolute inset-0 bg-black opacity-10"></div>
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                              <Building2 className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold">{property.type}</h3>
                              <div className="flex items-center mt-1">
                                <MapPin className="w-4 h-4 mr-1" />
                                <span className="text-sm opacity-90">{property.zone}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Badge de statut */}
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center ${
                            property.status === 'vendu' 
                              ? 'bg-red-500/20 text-red-100 border border-red-400/30' 
                              : 'bg-green-500/20 text-green-100 border border-green-400/30'
                          }`}>
                            {property.status === 'vendu' ? (
                              <>
                                <XCircle className="w-3 h-3 mr-1" />
                                VENDU
                              </>
                            ) : (
                              <>
                                <CheckCircle className="w-3 h-3 mr-1" />
                                DISPONIBLE
                              </>
                            )}
                          </div>
                        </div>
                        <div className='flex items-center justify-between'>
                          <div className="text-2xl font-bold">
                            {(<span>{property.budget.toLocaleString()}&nbsp;</span>)} 
                          </div>
                          <div>
                            {property.transaction }
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Property Media (Images et Vidéos) */}
                    <div className="relative p-6 bg-gray-50">
                      {/* Images */}
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-600 mb-2 flex items-center">
                          <SquarePen className="w-4 h-4 mr-1" /> Images
                        </h4>
                        {property.images && property.images.length > 0 ? (
                          <div className="relative">
                            <div className="grid grid-cols-3 gap-3">
                              {property.images.slice(0, 6).map((img, imgIndex) => (
                                <div key={`img-${imgIndex}`} className="relative group/img">
                                  <img 
                                    src={img} 
                                    alt={`Property ${property.type}`} 
                                    loading='lazy'
                                    className="w-full h-20 object-cover rounded-lg shadow-md border-2 border-gray-200 hover:border-blue-400 transition-all duration-200 cursor-pointer hover:scale-110 transform"
                                    onClick={() => {
                                      setSelectedProperty(property);
                                      setSelectedMediaType('image');
                                    }}
                                  />
                                  <button
                                    onClick={() => handleImgDelete(property.id, imgIndex, 'image')}
                                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all duration-200 shadow-lg hover:scale-110 transform"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                            {property.images.length > 6 && (
                              <div className="mt-3 text-center">
                                <span className="text-sm text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                                  +{property.images.length - 6} autres images
                                </span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-center py-4 text-gray-400 bg-gray-100 rounded-lg">
                            <span className="text-sm">Aucune image</span>
                          </div>
                        )}
                      </div>

                      {/* Vidéos */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-600 mb-2 flex items-center">
                          <Video className="w-4 h-4 mr-1" /> Vidéos
                        </h4>
                        {property.videos && property.videos.length > 0 ? (
                          <div className="relative">
                            <div className="grid grid-cols-3 gap-3">
                              {property.videos.slice(0, 3).map((video, videoIndex) => (
                                <div key={`video-${videoIndex}`} className="relative group/video">
                                  <div 
                                    className="w-full h-20 bg-gray-800 rounded-lg shadow-md border-2 border-gray-700 hover:border-blue-400 transition-all duration-200 cursor-pointer hover:scale-110 transform flex items-center justify-center"
                                    onClick={() => {
                                      setSelectedProperty(property);
                                      setSelectedMediaType('video');
                                    }}
                                  >
                                    <Video className="w-8 h-8 text-white" />
                                    <div className="absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-1 rounded">
                                      MP4
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => handleImgDelete(property.id, videoIndex, 'video')}
                                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-all duration-200 shadow-lg hover:scale-110 transform"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                            {property.videos.length > 3 && (
                              <div className="mt-3 text-center">
                                <span className="text-sm text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                                  +{property.videos.length - 3} autres vidéos
                                </span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-center py-4 text-gray-400 bg-gray-100 rounded-lg">
                            <span className="text-sm">Aucune vidéo</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Boutons d'ajout */}
                      <div className="flex space-x-2 mt-4">
                        <button
                          onClick={() => addMedia(property.id, 'image')}
                          className={`w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transform transition-all duration-200 ${
                            loadingAddImg ? 'cursor-progress animate-pulse' : 'cursor-pointer'
                          }`}
                          title="Ajouter une image"
                          disabled={loadingAddImg}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => addMedia(property.id, 'video')}
                          className={`w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transform transition-all duration-200 ${
                            loadingAddVideo ? 'cursor-progress animate-pulse' : 'cursor-pointer'
                          }`}
                          title="Ajouter une vidéo"
                          disabled={loadingAddVideo}
                        >
                          <Video className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Property Details */}
                    <div className="p-6 space-y-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Description</label>
                        <div className="bg-gray-50 rounded-lg p-3 border">
                          <p className="text-sm text-gray-700 line-clamp-3">{property.description || "Aucune description"}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Propriétaire</label>
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2 text-gray-400" />
                            <span className="text-sm text-gray-700 font-medium">{property.aboutOwner || "Non défini"}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Agent</label>
                          <p className="text-xs text-gray-600 line-clamp-2">{property.aboutAgent || "Non défini"}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-6 pt-0">
                      <div className="flex space-x-2 mb-3">
                        {/* Bouton de changement de statut */}
                        <button
                          onClick={() => handleStatusChange(property.id, property.status || 'disponible')}
                          className={`flex-1 inline-flex items-center justify-center px-4 py-2 text-white text-sm font-semibold rounded-xl hover:scale-105 transform transition-all duration-200 shadow-md hover:shadow-lg ${
                            property.status === 'vendu'
                              ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                              : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                          }`}
                          title={property.status === 'vendu' ? 'Marquer comme disponible' : 'Marquer comme vendu'}
                        >
                          {property.status === 'vendu' ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Disponible
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 mr-2" />
                              Vendu
                            </>
                          )}
                        </button>
                      </div>

                      {/* Checkbox pour l'affichage public du prix */}
                      <div className="flex items-center mb-3">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={property.display_p || false}
                            onChange={(e) => handleDisplayPriceChange(property.id, e.target.checked)}
                            className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">Afficher le prix publiquement</span>
                        </label>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 hover:scale-105 transform transition-all duration-200 shadow-md hover:shadow-lg"
                          onClick={() => setEditProperty(property)}
                        >
                          <SquarePen className="w-4 h-4 mr-2" />
                          Modifier
                        </button>
                        <button
                          className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-sm font-semibold rounded-xl hover:from-gray-700 hover:to-gray-800 hover:scale-105 transform transition-all duration-200 shadow-md hover:shadow-lg"
                          onClick={() => handleDelete(property.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer
                        </button>
                      </div>
                    </div>

                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-blue-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="text-center py-20">
                <div className="relative mb-8">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mb-6 shadow-lg">
                    <Home className="w-16 h-16 text-blue-400" />
                  </div>
                  <div className="absolute inset-0 w-32 h-32 mx-auto bg-gradient-to-br from-blue-200 to-blue-300 rounded-full animate-pulse opacity-50"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Aucune propriété pour le moment</h3>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">Commencez par ajouter votre première propriété pour démarrer la gestion de votre portefeuille immobilier</p>
                <button
                  onClick={addProperty}
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-2xl hover:from-blue-600 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
                >
                  <Home className="w-6 h-6 mr-3" />
                  Ajouter ma première propriété
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Media Preview Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={() => {
          setSelectedProperty(null);
          setSelectedMediaType(null);
        }}>
          <div className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">{selectedProperty.type} - {selectedProperty.zone}</h3>
                <button 
                  onClick={() => {
                    setSelectedProperty(null);
                    setSelectedMediaType(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              {selectedMediaType === 'image' ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedProperty.images?.map((img, idx) => (
                    <img 
                      key={idx}
                      src={img} 
                      loading='lazy'
                      alt={`${selectedProperty.type} ${idx + 1}`}
                      className="w-full h-48 object-cover rounded-lg shadow-md"
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedProperty.videos?.map((video, idx) => (
                    <div key={idx} className="bg-black rounded-lg overflow-hidden">
                      <video 
                        controls
                        className="w-full h-auto"
                        poster={selectedProperty.images?.[0] || ''}
                      >
                        <source src={video} type="video/mp4" />
                        Votre navigateur ne supporte pas la lecture de vidéos.
                      </video>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal d'édition */}
      {editProperty && (
        <EditPropertyModal
          property={editProperty}
          onClose={() => setEditProperty(null)}
          onUpdated={() => {
            setEditProperty(null);
            fetchProperty();
            setHighlightId(editProperty.id || null);
          }}
        />
      )}
    </div>
  );
};

export default Rooms;