import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmJson?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'info' | 'destructive';
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    variant = 'warning'
}) => {
    if (!isOpen) return null;

    const getVariantStyles = () => {
        switch (variant) {
            case 'danger':
            case 'destructive':
                return 'bg-destructive text-destructive-foreground hover:bg-destructive/90';
            case 'warning': return 'bg-warning text-warning-foreground hover:bg-warning/90';
            default: return 'bg-primary text-primary-foreground hover:bg-primary/90';
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in">
            <div
                className="w-full max-w-sm bg-card border border-border rounded-3xl shadow-2xl p-6 animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col items-center text-center gap-4">
                    <div className={`p-4 rounded-full ${variant === 'danger' || variant === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'}`}>
                        <AlertTriangle size={32} />
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-foreground">{title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 w-full mt-2">
                        <button
                            onClick={onClose}
                            className="px-4 py-3 bg-secondary text-muted-foreground font-bold rounded-xl hover:bg-secondary/80 transition-colors"
                        >
                            {cancelLabel}
                        </button>
                        <button
                            onClick={onConfirm}
                            className={`px-4 py-3 font-bold rounded-xl transition-all shadow-lg ${getVariantStyles()}`}
                        >
                            {confirmLabel}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
