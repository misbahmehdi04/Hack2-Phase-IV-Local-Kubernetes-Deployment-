'use client';

import React from 'react';
import { Task } from '@/types/task';
import { motion } from 'framer-motion';

interface TaskItemProps {
  task: Task;
  onToggleComplete?: (id: string) => void;
  onDelete?: (id: string) => void;
  onClick?: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDelete, onClick }) => {
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleComplete) {
      onToggleComplete(task.id);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onToggleComplete) {
        onToggleComplete(task.id);
      }
    }
  };

  return (
    <motion.div
      className={`p-5 rounded-xl border shadow-sm transition-all duration-300 ${
        task.completed
          ? 'bg-slate-800/50 border-slate-700/50 opacity-80 hover:opacity-100'
          : 'bg-slate-900 border-slate-700 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10'
      }`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="listitem"
      aria-label={`${task.title}, ${task.completed ? 'completed' : 'pending'}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <div className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-4">
        <button
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggle(e as any);
            }
          }}
          className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
            task.completed
              ? 'bg-green-500 border-green-500 text-white shadow-sm'
              : 'border-slate-500 hover:border-indigo-500 hover:bg-indigo-500/20'
          }`}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          tabIndex={0}
        >
          {task.completed && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

            <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3
              className={`text-base sm:text-lg font-semibold truncate ${
                task.completed ? 'line-through text-slate-500' : 'text-slate-100'
              }`}
            >
              {task.title}
            </h3>

            {/* Delete button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onDelete) {
                  onDelete(task.id);
                }
              }}
              className="ml-2 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-slate-500 hover:bg-red-500/20 hover:text-red-400 transition-colors duration-200"
              aria-label="Delete task"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          {task.description && (
            <p
              className={`mt-2 text-sm ${
                task.completed ? 'line-through text-slate-600' : 'text-slate-400'
              }`}
            >
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700">
              <svg className="w-3 h-3 mr-1 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
            {task.dueDate && (
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                new Date(task.dueDate) < new Date() && !task.completed
                  ? 'bg-red-900/30 text-red-400 border border-red-800'
                  : task.completed
                  ? 'bg-green-900/30 text-green-400 border border-green-800'
                  : 'bg-indigo-900/30 text-indigo-400 border border-indigo-800'
              }`}>
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskItem;