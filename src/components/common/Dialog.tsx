import React , {useEffect} from 'react'

interface DialogProps{
    isOpen : boolean
    onClose : ()=>void
    children : React.ReactNode
}

const Dialog: React.FC<DialogProps> = ({isOpen, onClose, children}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if(!isOpen) return null;
  return (
    <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50'>
        <div className='bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-lg w-full max-w-md'>
            {children}
        </div>
    </div>
  )
}

export default Dialog