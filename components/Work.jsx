import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Work = ({isDarkMode}) => {
  return (
    <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 1 }}
    id='work' className='w-full px-[12%] py-10 scroll-mt-20'>

      <motion.h4 
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className='text-center mb-2 text-lg font-Ovo'>
      Mon portfolio</motion.h4>

      <motion.h2
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className='text-center text-5xl font-Ovo'>
      Mes Projets récents </motion.h2>

      <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.7, duration: 0.5 }}
      className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
      Une sélection de mes projets professionnels, développés en collaboration avec des entreprises et des institutions avec lesquelles j'ai eu le privilège de travailler.</motion.p>

    <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: 0.9, duration: 0.6 }}
    className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 gap-8'>
    {workData.map((project, index) => (
        <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            key={index}
            className='bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group overflow-hidden'
            style={{ 
              backgroundImage: `url(${project.bgImage})`,
              minHeight: '400px'
            }}
        >
            {/* Overlay gradient pour meilleure lisibilité */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>
            
            {/* Conteneur de contenu agrandi */}
            <div className='bg-white w-11/12 rounded-md absolute bottom-4 left-1/2 -translate-x-1/2 py-4 px-6 flex flex-col duration-500 group-hover:bottom-6 shadow-lg max-h-[85%] overflow-hidden'>
                <div className='flex-1 overflow-hidden mb-3'>
                    <h2 className='font-semibold text-lg mb-2 line-clamp-2'>{project.title}</h2>
                    
                    {/* Description avec scroll amélioré */}
                    <div className='relative'>
                        <p className='text-sm text-gray-700 leading-relaxed overflow-y-auto max-h-48 pr-2 custom-scrollbar'>
                            {project.description}
                        </p>
                        {/* Gradient fade en bas pour indiquer plus de contenu */}
                        <div className='absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none'></div>
                    </div>
                </div>
                
                {/* Bouton d'action */}
                <div className='flex justify-end mt-2'>
                    <div className='border rounded-full border-black w-10 h-10 flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition'>
                        <Image src={assets.send_icon} alt='send icon' className='w-5' />
                    </div>
                </div>
            </div>
        </motion.div>
    ))}
    </motion.div>


    {/* Styles pour la scrollbar personnalisée */}
    <style jsx global>{`
      .custom-scrollbar::-webkit-scrollbar {
        width: 6px;
      }
      .custom-scrollbar::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 10px;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 10px;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: #555;
      }
    `}</style>

    </motion.div>
  )
}

export default Work