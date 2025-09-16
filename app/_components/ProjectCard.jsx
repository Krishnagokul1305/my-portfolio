"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative w-full h-[500px] border border-gray-900 overflow-hidden cursor-pointer group bg-gray-900 isolate"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeIn" }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.2 }}
        animate={{ scale: isHovered ? 1.2 : 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
      </motion.div>

      <div className="absolute top-6 left-6 z-10">
        <span className="bg-white/95 backdrop-blur-sm text-black px-3 py-1.5 text-sm font-medium">
          {project.category}
        </span>
      </div>

      <div className="absolute top-6 right-6 z-10">
        <span className="text-white text-sm font-medium drop-shadow-lg">
          /{project.year}
        </span>
      </div>

      <motion.div
        className="absolute inset-0 flex flex-col justify-center items-center z-10"
        animate={{
          opacity: isHovered ? 0 : 1,
          scale: isHovered ? 0.75 : 1,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-black text-xl font-bold">
            <img src={project.logo || "/placeholder.svg"} alt={project.title} />
          </div>
          <h2 className="text-white text-4xl font-bold tracking-tight drop-shadow-lg">
            {project.title}
          </h2>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 px-3 md:px-5 z-30"
        animate={{
          y: isHovered ? -20 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h3 className="text-white text-xl sm:text-2xl font-bold drop-shadow-lg">
          {project.title}.
        </h3>

        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
            height: isHovered ? "auto" : 0,
          }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          className="overflow-hidden"
        >
          <div className="pt-3">
            <div className="w-full h-px bg-white/20 mb-3" />
            <p className="text-white text-sm sm:text-base leading-relaxed max-w-xl drop-shadow-md">
              {project.description}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
