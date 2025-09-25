import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import React from 'react';

interface TeamCardProps {
    name: string;
    shortName: string;
    job: string;
    phone?: string;
    description: string;
    index: number;
}

const TeamCard: React.FC<TeamCardProps> = ({ name, shortName, job, phone, description, index }) => {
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
        className='h-100 col-span-1 grid grid-cols-1 grid-rows-7 hover:-translate-y-2 shadow-2xl/30 rounded-xl bg-white transition-all duration-200'>
           
            <div className='row-span-2 flex justify-center items-center '>
                <div className='w-30 h-30 text-3xl flex justify-center items-center rounded-full bg-gradient-main text-white'>
                    {shortName}
                </div>
            </div>
            <h1 className='row-span-2 text-3xl font-bold text-dark-gray justify-self-cente text-center'>
                {name}
                <div className='text-lg text-c0 justify-self-center'>
                    {job}
                </div>
                {phone && (
                    <a href={`tel:${phone}`} className='relative flex justify-center items-center justify-self-center text-lg z-20'>
                        <Phone size={20} /> {phone}
                    </a>
                )} 
            </h1>
            
            <div className='px-5 pb-5 row-span-3 flex flex-col justify-center items-center z-10 text-blue-950/50'>
                <div className='text-center'>
                    {description}
                </div>
            </div>

        </motion.div>
    );
};

export default TeamCard;