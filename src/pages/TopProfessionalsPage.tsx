import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import TopProfessionals from '@/components/TopProfessionals';

const TopProfessionalsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="animate-in fade-in duration-500 pb-20 p-4 md:p-8 max-w-4xl mx-auto">
            <div className="mb-6 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-secondary rounded-full md:hidden">
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-2xl md:text-3xl font-black">Ranking Mensal 🏆</h1>
                    <p className="text-muted-foreground">Os melhores profissionais da plataforma.</p>
                </div>
            </div>

            <TopProfessionals />
        </div>
    );
};

export default TopProfessionalsPage;
