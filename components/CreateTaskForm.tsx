'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { TaskFormValues, taskSchema } from '@/validation/taskSchema';
import { useCreateTask } from '@/hooks/useCreateTask';
import { Task } from '@/types/task';

interface CreateTaskFormProps {
  onTaskCreated?: (task: Task) => void;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const CreateTaskForm: React.FC<CreateTaskFormProps> = ({ onTaskCreated, onSuccess, onCancel }) => {
  const { createTask, loading, error, success } = useCreateTask();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    trigger,
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      dueDate: '',
    },
  });

  const titleValue = watch('title', '');
  const descriptionValue = watch('description', '');
  const dueDateValue = watch('dueDate', '');

  // Trigger validation when values change for real-time feedback
  React.useEffect(() => {
    if (titleValue) {
      trigger('title');
    }
  }, [titleValue, trigger]);

  React.useEffect(() => {
    if (descriptionValue) {
      trigger('description');
    }
  }, [descriptionValue, trigger]);

  React.useEffect(() => {
    if (dueDateValue) {
      trigger('dueDate');
    }
  }, [dueDateValue, trigger]);

  const onSubmit = async (data: TaskFormValues) => {
    const result = await createTask({
      title: data.title,
      description: data.description || undefined,
      dueDate: data.dueDate || undefined,
      completed: false,
    });

    if (result) {
      reset();
      if (onTaskCreated) {
        onTaskCreated(result);
      }
      if (onSuccess) {
        onSuccess();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-900/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl w-full border border-slate-700/50"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-100">Create New Task</h2>
        <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
          </svg>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-900/30 text-red-400 rounded-xl border border-red-800/50 flex items-start">
          <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-900/30 text-green-400 rounded-xl border border-green-800/50 flex items-start">
          <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Task created successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-semibold text-slate-300">
            Title *
          </label>
          <input
            id="title"
            type="text"
            className={`w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl shadow-sm transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
              text-slate-100 placeholder:text-slate-500
              ${errors.title
                ? 'border-red-500/50 focus:ring-red-500'
                : 'hover:border-slate-600'}`}
            placeholder="Enter task title"
            {...register('title')}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p
              id="title-error"
              className="flex items-center text-sm text-red-400 mt-1"
            >
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.title.message}
            </p>
          )}
          <p className={`mt-1 text-xs text-right ${
            titleValue.length > 180 ? 'text-red-400' : 'text-slate-500'
          }`}>
            {titleValue.length}/200 characters
            {titleValue.length > 180 && titleValue.length <= 200 && (
              <span> - Approaching limit</span>
            )}
            {titleValue.length > 200 && (
              <span> - Too long!</span>
            )}
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-semibold text-slate-300">
            Description
          </label>
          <textarea
            id="description"
            rows={3}
            className={`w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl shadow-sm transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
              text-slate-100 placeholder:text-slate-500 resize-none
              ${errors.description
                ? 'border-red-500/50 focus:ring-red-500'
                : 'hover:border-slate-600'}`}
            placeholder="Enter task description (optional)"
            {...register('description')}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          {errors.description && (
            <p
              id="description-error"
              className="flex items-center text-sm text-red-400 mt-1"
            >
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.description.message}
            </p>
          )}
          <p className={`mt-1 text-xs text-right ${
            descriptionValue.length > 900 ? 'text-red-400' : 'text-slate-500'
          }`}>
            {descriptionValue.length}/1000 characters
            {descriptionValue.length > 900 && descriptionValue.length <= 1000 && (
              <span> - Approaching limit</span>
            )}
            {descriptionValue.length > 1000 && (
              <span> - Too long!</span>
            )}
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="dueDate" className="block text-sm font-semibold text-slate-300">
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
            className={`w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl shadow-sm transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
              text-slate-100
              ${errors.dueDate
                ? 'border-red-500/50 focus:ring-red-500'
                : 'hover:border-slate-600'}`}
            {...register('dueDate')}
            aria-invalid={!!errors.dueDate}
            aria-describedby={errors.dueDate ? "dueDate-error" : undefined}
          />
          {errors.dueDate && (
            <p
              id="dueDate-error"
              className="flex items-center text-sm text-red-400 mt-1"
            >
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.dueDate.message}
            </p>
          )}
        </div>

        <div className="flex space-x-3 pt-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-3 border border-slate-600 text-sm font-medium rounded-xl text-slate-300 bg-slate-800/50 hover:bg-slate-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 hover:border-slate-500"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="flex-1 px-4 py-3 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] hover:shadow-lg hover:shadow-indigo-500/25"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating...
              </span>
            ) : 'Create Task'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreateTaskForm;