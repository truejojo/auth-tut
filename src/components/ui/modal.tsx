import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';
import React from 'react';

export const Modal = Dialog.Root;
export const ModalTrigger = Dialog.Trigger;
export const ModalClose = Dialog.Close;

type ModalContentProps = React.ComponentPropsWithoutRef<typeof Dialog.Content> & {
  overlayClassName?: string;
};

export const ModalContent = ({
  className,
  overlayClassName,
  children,
  ...props
}: ModalContentProps) => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay
        className={cn(
          'fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out',
          overlayClassName,
        )}
      />
      <Dialog.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-4 shadow-lg outline-none text-gray-900 data-[state=open]:animate-in data-[state=closed]:animate-out',
          className,
        )}
        {...props}
      >
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export const ModalHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('mb-3 flex items-center justify-between', className)} {...props} />
);

export const ModalTitle = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof Dialog.Title>) => (
  <Dialog.Title className={cn('text-sm font-semibold', className)} {...props} />
);

export const ModalDescription = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof Dialog.Description>) => (
  <Dialog.Description className={cn('text-sm text-gray-600', className)} {...props} />
);

export const ModalFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('mt-4 flex items-center justify-end gap-2', className)} {...props} />
);
