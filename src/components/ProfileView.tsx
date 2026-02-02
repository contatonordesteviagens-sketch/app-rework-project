import React, { useRef, useState } from 'react';
import { Settings, Grid, Tag, Bookmark, Camera, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { usePosts, getCategoryLabel } from '@/hooks/usePosts';
import { useFavorites } from '@/hooks/useFavorites';
import { supabase } from '@/integrations/supabase/client';

const ProfileView: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const { posts } = usePosts();
  const { favorites } = useFavorites();
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'tagged' | 'saved'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: profile?.name || '',
    bio: profile?.bio || '',
    location: profile?.location || '',
    instagram_handle: profile?.instagram_handle || '',
    whatsapp: profile?.whatsapp || ''
  });

  const userPosts = posts.filter(p => p.user_id === profile?.user_id);
  const savedPosts = posts.filter(p => favorites.includes(p.id));

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Arquivo muito grande. Máximo: 5MB');
      return;
    }

    setIsUploading(true);
    try {
      // For now, convert to base64 (in production, would upload to storage)
      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUrl = reader.result as string;
        await updateProfile({ avatar: dataUrl });
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading avatar:', error);
      alert('Erro ao atualizar foto');
      setIsUploading(false);
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSaveProfile = async () => {
    await updateProfile(editData);
    setIsEditing(false);
  };

  if (!profile) return null;

  return (
    <div className="flex flex-col animate-in">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Profile Header - Responsive */}
      <div className="px-5 py-6 md:px-8 md:py-8">
        {/* Desktop layout: horizontal */}
        <div className="flex flex-col md:flex-row md:items-start md:gap-12">
          {/* Avatar section */}
          <div className="flex items-center justify-between w-full md:w-auto mb-6 md:mb-0">
            <div className="relative">
              <div 
                className="w-20 h-20 md:w-36 md:h-36 rounded-full p-1 instagram-gradient cursor-pointer group"
                onClick={handleAvatarClick}
              >
                <img 
                  src={profile.avatar || `https://ui-avatars.com/api/?name=${profile.name}&background=8B5CF6&color=fff`}
                  className={`w-full h-full rounded-full border-2 border-card object-cover transition-opacity ${
                    isUploading ? 'opacity-50' : 'group-hover:opacity-80'
                  }`}
                  alt="Profile" 
                />
                {/* Camera overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 bg-foreground/80 rounded-full">
                    <Camera size={20} className="text-background" />
                  </div>
                </div>
              </div>
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 size={24} className="animate-spin text-accent" />
                </div>
              )}
            </div>
             
            {/* Stats - visible on mobile next to avatar */}
            <div className="flex gap-6 md:hidden">
              <div className="flex flex-col items-center">
                <span className="font-bold text-lg text-foreground">{userPosts.length}</span>
                <span className="text-xs text-muted-foreground">Publicações</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-lg text-foreground">{profile.completed_projects || 0}</span>
                <span className="text-xs text-muted-foreground">Projetos</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-lg text-foreground">{profile.credits}</span>
                <span className="text-xs text-muted-foreground">Créditos</span>
              </div>
            </div>
          </div>

          {/* Info section */}
          <div className="flex-1">
            {/* Desktop stats - hidden on mobile */}
            <div className="hidden md:flex gap-8 mb-6">
              <div className="flex flex-col items-center">
                <span className="font-bold text-xl text-foreground">{userPosts.length}</span>
                <span className="text-sm text-muted-foreground">Publicações</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-xl text-foreground">{profile.completed_projects || 0}</span>
                <span className="text-sm text-muted-foreground">Projetos</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-xl text-foreground">{profile.credits}</span>
                <span className="text-sm text-muted-foreground">Créditos</span>
              </div>
            </div>

            {/* Bio section */}
            {isEditing ? (
              <div className="space-y-3 mb-4">
                <input
                  type="text"
                  placeholder="Nome"
                  value={editData.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
                <textarea
                  placeholder="Bio"
                  value={editData.bio}
                  onChange={(e) => setEditData({...editData, bio: e.target.value})}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm resize-none"
                  rows={2}
                />
                <input
                  type="text"
                  placeholder="Localização"
                  value={editData.location}
                  onChange={(e) => setEditData({...editData, location: e.target.value})}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
                <input
                  type="text"
                  placeholder="@instagram"
                  value={editData.instagram_handle}
                  onChange={(e) => setEditData({...editData, instagram_handle: e.target.value})}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
                <input
                  type="text"
                  placeholder="WhatsApp (com DDD)"
                  value={editData.whatsapp}
                  onChange={(e) => setEditData({...editData, whatsapp: e.target.value})}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
              </div>
            ) : (
              <div className="w-full mb-4">
                <h2 className="font-bold text-sm md:text-base mb-1 text-foreground">{profile.name}</h2>
                <p className="text-xs md:text-sm text-muted-foreground mb-2">
                  @{profile.username} • {profile.type === 'PROFESSIONAL' ? 'Prestador de Serviço' : 'Contratante'}
                </p>
                <p className="text-sm md:text-base text-foreground mb-3">{profile.bio || 'Sem bio ainda'}</p>
                <div className="flex flex-wrap gap-2 text-xs md:text-sm text-accent font-medium">
                  <span>📍 {profile.location}</span>
                  {profile.instagram_handle && <span>📸 @{profile.instagram_handle}</span>}
                  {profile.whatsapp && <span>📱 {profile.whatsapp}</span>}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2 w-full md:w-auto">
              {isEditing ? (
                <>
                  <button 
                    onClick={handleSaveProfile}
                    className="flex-1 md:flex-none md:px-8 py-2 bg-accent text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-colors"
                  >
                    Salvar
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 md:flex-none md:px-8 py-2 bg-secondary rounded-lg text-sm font-semibold text-foreground hover:bg-border transition-colors"
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => {
                      setEditData({
                        name: profile.name,
                        bio: profile.bio,
                        location: profile.location,
                        instagram_handle: profile.instagram_handle,
                        whatsapp: profile.whatsapp
                      });
                      setIsEditing(true);
                    }}
                    className="flex-1 md:flex-none md:px-8 py-2 bg-secondary rounded-lg text-sm font-semibold text-foreground hover:bg-border transition-colors"
                  >
                    Editar perfil
                  </button>
                  <button className="px-3 py-2 bg-secondary rounded-lg hover:bg-border transition-colors">
                    <Settings size={18} className="text-foreground" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex border-t border-border">
        <button 
          onClick={() => setActiveTab('posts')}
          className={`flex-1 py-3 flex justify-center ${activeTab === 'posts' ? 'border-b-2 border-foreground' : ''}`}
        >
          <Grid size={22} className={activeTab === 'posts' ? 'text-foreground' : 'text-muted-foreground'} />
        </button>
        <button 
          onClick={() => setActiveTab('tagged')}
          className={`flex-1 py-3 flex justify-center ${activeTab === 'tagged' ? 'border-b-2 border-foreground' : ''}`}
        >
          <Tag size={22} className={activeTab === 'tagged' ? 'text-foreground' : 'text-muted-foreground'} />
        </button>
        <button 
          onClick={() => setActiveTab('saved')}
          className={`flex-1 py-3 flex justify-center ${activeTab === 'saved' ? 'border-b-2 border-foreground' : ''}`}
        >
          <Bookmark size={22} className={activeTab === 'saved' ? 'text-foreground' : 'text-muted-foreground'} />
        </button>
      </div>

      {/* Posts grid - responsive columns */}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[1px] bg-border">
        {(activeTab === 'posts' ? userPosts : activeTab === 'saved' ? savedPosts : []).map((post) => (
          <div key={post.id} className="aspect-square bg-card flex items-center justify-center p-2">
            <div className="w-full h-full bg-secondary border border-border rounded flex flex-col items-center justify-center text-2xs text-muted-foreground font-bold text-center p-2">
              <span className={`text-3xs uppercase font-black mb-1 ${post.type === 'SERVICE' ? 'text-accent' : 'text-success'}`}>
                {post.type === 'SERVICE' ? 'Serviço' : 'Vaga'}
              </span>
              <span className="line-clamp-2">{getCategoryLabel(post.category)}</span>
            </div>
          </div>
        ))}

        {/* Empty states */}
        {activeTab === 'posts' && userPosts.length === 0 && (
          <div className="col-span-full py-10 text-center text-muted-foreground">
            <Grid size={40} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">Nenhuma publicação ainda</p>
          </div>
        )}
        {activeTab === 'saved' && savedPosts.length === 0 && (
          <div className="col-span-full py-10 text-center text-muted-foreground">
            <Bookmark size={40} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">Nenhum post salvo</p>
          </div>
        )}
        {activeTab === 'tagged' && (
          <div className="col-span-full py-10 text-center text-muted-foreground">
            <Tag size={40} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">Nenhuma marcação</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileView;
