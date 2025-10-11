"use client";
import { AnimatePresence, motion } from "framer-motion";

interface Props {
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({ onClose, onConfirm }: Props) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0  bg-white/20 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full"
        >
          <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
          <p className="mb-6">Are you sure you want to delete this employee?</p>
          <div className="flex justify-end space-x-2">
            <button onClick={onClose} className="px-4 py-2 border rounded">
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
