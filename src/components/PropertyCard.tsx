import { motion } from 'framer-motion';
import React from 'react';

type Property = {
  id: string;
  type: string;
  zone: string;
  budget: number;
  display_p?: boolean; // Champ optionnel pour l'affichage public du prix
  transaction: string; // J'ai corrigé la faute de frappe "transation" en "transaction"
  description: string; 
  images: string[];
  featured: boolean;
  status: string; 
}

interface PropertyCardProps {
  property: Property;
  index: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index }) => {
  const { id, type, zone, budget, display_p, description, images, status } = property;

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        delay: index * 0.1
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="bg-white border-2 hover:border-accent-gold border-accent-gold/20 rounded-lg overflow-hidden shadow-luxury transform hover:scale-105 transition duration-300"
    >
      <div className="relative">
        {images && images.length > 0 ? (
          <img
            src={images[0]}
            alt="property"
            loading="lazy"
            className="object-cover w-full h-64 select-none pointer-events-none"
            onContextMenu={(e) => e.preventDefault()}
          />
        ) : (
          <div className="h-50 w-full py-10 text-gray-400 bg-gray-200 text-center">
            Pas d'image
          </div>
        )}
        
        {/* Badge de statut */}
        {status && (
          <div
            className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white shadow-lg ${
              status === 'vendu' ? 'bg-red-600' : 'bg-green-600'
            }`}
          >
            {status === 'vendu' ? 'VENDU' : 'DISPONIBLE'}
          </div>
        )}
        
        {property.featured && (
          <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
            Sélection spéciale
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="font-serif text-xl font-semibold text-primary-800 mb-2">
          {type}/{zone}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between">
          <div className="text-primary-800">
            {display_p && (
              <>
                <span className="text-sm text-gray-500"></span>
                <span className="font-semibold text-xl text-c0/40">{budget}</span>
              </>
            )}
          </div>
          <a
            href={`/property/${id}/#details`}
            className="bg-c0 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300"
          >
            Afficher les détails
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;