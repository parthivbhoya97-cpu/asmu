import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';

const SUGGESTIONS = ['Princess', 'Sweetheart', 'My Love', 'Angel', 'Cutie', 'Sunshine'];

export default function NicknameModal({ open, currentNickname, onSave, onClose }) {
  const [value, setValue] = useState(currentNickname || 'Princess');

  useEffect(() => {
    if (open) {
      setValue(currentNickname || 'Princess');
    }
  }, [open, currentNickname]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = value.trim().slice(0, 32) || 'Princess';
    onSave(cleaned);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="nickname-title"
            className="glass-card relative w-full max-w-md rounded-3xl p-6 sm:p-7"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 p-2 rounded-full hover:bg-pink-200/40 dark:hover:bg-white/10 transition cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-5">
              <span className="text-4xl inline-block mb-2">🧸</span>
              <h3 id="nickname-title" className="font-display text-3xl font-bold">
                What should I call you?
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Apology Teddy will remember this nickname on every screen and letter.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  maxLength={32}
                  autoFocus
                  placeholder="Enter a sweet nickname..."
                  className="w-full rounded-2xl px-4 py-3 text-center text-lg font-bold bg-white/75 dark:bg-black/25 border border-[var(--surface-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setValue(name)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                      value === name
                        ? 'bg-pink-500 text-white border-pink-500'
                        : 'border-[var(--surface-border)] bg-white/50 dark:bg-white/5 hover:border-pink-400'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn-soft px-5 py-2.5 text-sm">
                  Cancel
                </button>
                <button type="submit" className="btn-romantic px-6 py-2.5 text-sm">
                  <Heart className="w-4 h-4 fill-current" />
                  Save Nickname
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
