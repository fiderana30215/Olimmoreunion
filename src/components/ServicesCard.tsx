import { motion } from 'framer-motion';
import React from 'react';

interface ServicesCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    index: number;
}

const ServicesCard: React.FC<ServicesCardProps> = ({ title, description, icon, index }) => {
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
            className="border border-c0/30 hover:-translate-y-2 shadow-2xl/30 rounded-xl bg-white transition-all duration-200"
        >
            <div className="flex flex-col h-full p-6">
                <div className="flex justify-center items-center mb-6">
                    <div className="w-20 h-20 flex justify-center items-center rounded-full bg-gradient-main text-c3">
                        {icon}
                    </div>
                </div>
                <h3 className="text-3xl font-bold text-c0 text-center mb-4">
                    {title}
                </h3>
                <div className="text-blue-950/50 text-center flex-grow">
                    {description}
                </div>
            </div>
        </motion.div>
    );
};

export default ServicesCard;