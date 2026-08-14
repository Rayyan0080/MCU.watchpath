import React from 'react';
import { motion } from 'framer-motion';
import { MarvelCard } from './MarvelCard';
import type { MarvelEntry } from '@/types';

interface CardGridProps {
  entries: MarvelEntry[];
  onCardClick?: (entry: MarvelEntry) => void;
  onFocusGraph?: (entry: MarvelEntry) => void;
  compact?: boolean;
}

export const CardGrid: React.FC<CardGridProps> = ({ entries, onCardClick, onFocusGraph, compact }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className={`card-grid ${compact ? 'compact' : ''}`}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {entries.map((entry) => (
        <motion.div key={entry.id} variants={itemVariants}>
          <MarvelCard 
            entry={entry} 
            onClick={onCardClick} 
            onFocusGraph={onFocusGraph} 
          />
        </motion.div>
      ))}
    </motion.div>
  );
};
