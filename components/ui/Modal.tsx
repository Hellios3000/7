'use client';
import * as React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Modal = ({ 
  children, 
  trigger, 
  title, 
  open, 
  onOpenChange 
}: { 
  children: React.ReactNode; 
  trigger?: React.ReactNode; 
  title?: string; 
  open?: boolean; 
  onOpenChange?: (open: boolean) => void; 
}) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
      <Dialog.Content className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[95vw] max-w-md bg-white p-6 rounded-xl shadow-2xl z-[51] focus:outline-none">
        <div className="flex items-center justify-between mb-4">
          <Dialog.Title className="text-xl font-bold">{title}</Dialog.Title>
          <Dialog.Close className="text-gray-400 hover:text-black">
            <X size={24} />
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);