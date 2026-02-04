import React, { useState } from 'react';
import { Settings, Grid, Tag, Bookmark, Share2, Gift } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { usePosts, getCategoryLabel } from '@/hooks/usePosts';
import { useFavorites } from '@/hooks/useFavorites';
import EmojiPicker from './EmojiPicker';
import ProfileStats from './ProfileStats';
import AffiliateDashboard from './AffiliateDashboard';
import { getCategoryColor } from '@/lib/categoryColors';

const ProfileView: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const { posts, deletePost, fetchPosts } = usePosts();
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'posts' | 'tagged' | 'saved' | 'referrals'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: profile?.name || '',
    bio: profile?.bio || '',
    location: profile?.location || '',
    instagram_handle: profile?.instagram_handle || '',
    whatsapp: profile?.whatsapp || '',

    type: profile?.type || 'PROFESSIONAL' as 'PROFESSIONAL' | 'CLIENT'
  });

  const userPosts = posts.filter(p => p.user_id === profile?.user_id);
  const savedPosts = posts.filter(p => favorites.includes(p.id));

  // Emoji selection is handled via category_emojis in a separate flow
  const handleEmojiSelect = (_emoji: string) => {
    // Not used in this component anymore
  };

  const handleSaveProfile = async () => {
    await updateProfile(editData);
    setIsEditing(false);
  };

  if (!profile) return null;

  return (
    <div className="flex flex-col animate-in">
      {/* Profile Header - Responsive */}
      <div className="px-5 py-6 md:px-8 md:py-8">
        {/* Desktop layout: horizontal */}
        <div className="flex flex-col md:flex-row md:items-start md:gap-12">
          {/* Avatar section */}
          <div className="flex items-center justify-between w-full md:w-auto mb-6 md:mb-0">
            <div className="relative">
              <Link to={`/u/${profile.username}`}>
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-secondary border-2 border-accent flex items-center justify-center text-5xl md:text-6xl cursor-pointer hover:opacity-80 transition-opacity">
                  🧑‍💼
                </div>
              </Link>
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
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
                <textarea
                  placeholder="Bio"
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm resize-none"
                  rows={2}
                />
                <input
                  type="text"
                  placeholder="Localização"
                  value={editData.location}
                  onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />

                <input
                  type="text"
                  placeholder="@instagram ou link"
                  value={editData.instagram_handle}
                  onChange={(e) => {
                    // Extract handle if user pastes full URL
                    let value = e.target.value;
                    if (value.includes('instagram.com/')) {
                      value = value.split('instagram.com/')[1].split('/')[0].split('?')[0];
                    }
                    if (value.startsWith('@')) {
                      value = value.substring(1);
                    }
                    setEditData({ ...editData, instagram_handle: value });
                  }}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
                <p className="text-xs text-muted-foreground ml-1">Digite apenas seu usuário (sem @ ou link complete)</p>
                <input
                  type="text"
                  placeholder="WhatsApp (com DDD)"
                  value={editData.whatsapp}
                  onChange={(e) => setEditData({ ...editData, whatsapp: e.target.value })}
                  className="w-full p-2 bg-secondary border border-border rounded-lg text-sm"
                />
              </div>
            ) : (
              <div className="w-full mb-4">
                <h2 className="font-bold text-sm md:text-base mb-1 text-foreground">{profile.name}</h2>
                <p className="text-xs md:text-sm text-muted-foreground mb-2">
                  @{profile.username}
                </p>
                <p className="text-sm md:text-base text-foreground mb-3">{profile.bio || 'Sem bio ainda'}</p>
                <div className="flex flex-wrap gap-2 text-xs md:text-sm text-accent font-medium">
                  <span>📍 {profile.location}</span>
                  {profile.instagram_handle && (
                    <a
                      href={`https://instagram.com/${profile.instagram_handle.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      📸 @{profile.instagram_handle.replace('@', '')}
                    </a>
                  )}
                  {profile.whatsapp && (
                    <a
                      href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      📱 {profile.whatsapp}
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2 w-full">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSaveProfile}
                    className="flex-1 px-4 py-2 brand-gradient-bg text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Salvar Alterações
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-secondary text-muted-foreground font-medium rounded-xl hover:bg-secondary/80"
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
                        whatsapp: profile.whatsapp,
                        type: profile.type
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
                  <button
                    onClick={() => {
                      const url = window.location.href.replace('/profile', `/u/${profile.username}`);
                      if (navigator.share) {
                        navigator.share({ title: 'Meu Perfil b2bico', url }).catch(console.error);
                      } else {
                        navigator.clipboard.writeText(url);
                        alert('Link do perfil copiado!');
                      }
                    }}
                    className="px-3 py-2 bg-secondary rounded-lg hover:bg-border transition-colors text-accent"
                  >
                    <Share2 size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Stats - Premium Analytics */}
      <div className="px-5 md:px-8">
        <ProfileStats />
      </div>

      {/* Tabs - Posts / Tagged / Saved / Referrals */}
      <div className="flex border-t border-border overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex-1 min-w-[80px] py-3 flex items-center justify-center gap-2 ${activeTab === 'posts' ? 'border-b-2 border-foreground' : ''}`}
        >
          <Grid size={20} className={activeTab === 'posts' ? 'text-foreground' : 'text-muted-foreground'} />
          <span className={`text-sm font-medium ${activeTab === 'posts' ? 'text-foreground' : 'text-muted-foreground'}`}>Posts</span>
        </button>
        <button
          onClick={() => setActiveTab('referrals')}
          className={`flex-1 min-w-[80px] py-3 flex items-center justify-center gap-2 ${activeTab === 'referrals' ? 'border-b-2 border-purple-600' : ''}`}
        >
          <Gift size={20} className={activeTab === 'referrals' ? 'text-purple-600' : 'text-muted-foreground'} />
          <span className={`text-sm font-medium ${activeTab === 'referrals' ? 'text-purple-600' : 'text-muted-foreground'}`}>Indique</span>
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`flex-1 min-w-[80px] py-3 flex items-center justify-center gap-2 ${activeTab === 'saved' ? 'border-b-2 border-foreground' : ''}`}
        >
          <Bookmark size={20} className={activeTab === 'saved' ? 'text-foreground' : 'text-muted-foreground'} />
          <span className={`hidden md:inline text-sm font-medium ${activeTab === 'saved' ? 'text-foreground' : 'text-muted-foreground'}`}>Salvos</span>
        </button>
        <button
          onClick={() => setActiveTab('tagged')}
          className={`flex-1 min-w-[80px] py-3 flex items-center justify-center gap-2 ${activeTab === 'tagged' ? 'border-b-2 border-foreground' : ''}`}
        >
          <Tag size={20} className={activeTab === 'tagged' ? 'text-foreground' : 'text-muted-foreground'} />
          <span className={`hidden md:inline text-sm font-medium ${activeTab === 'tagged' ? 'text-foreground' : 'text-muted-foreground'}`}>Marcados</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-border min-h-[300px]">
        {activeTab === 'referrals' ? (
          <div className="p-4 bg-background">
            <AffiliateDashboard />
          </div>
        ) : (
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1">
            {(activeTab === 'posts' ? userPosts : activeTab === 'saved' ? savedPosts : []).map((post) => {
              const categoryColor = getCategoryColor(post.category);
              return (
                <div key={post.id} className="aspect-square bg-card relative group overflow-hidden">
                  {/* Color Background */}
                  <div className={`w-full h-full ${categoryColor.bg} border ${categoryColor.border} flex flex-col items-center justify-center p-3 transition-all`}>
                    <span className="text-2xl mb-2">{categoryColor.icon}</span>
                    <span className={`text-3xs uppercase font-black mb-1 ${post.type === 'SERVICE' ? categoryColor.text : 'text-blue-600'}`}>
                      {post.type === 'SERVICE' ? 'Serviço' : 'Vaga'}
                    </span>
                    <span className={`text-2xs font-bold text-center line-clamp-2 ${categoryColor.text}`}>
                      {getCategoryLabel(post.category)}
                    </span>
                  </div>

                  {/* Edit Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => navigate(`/create?edit=${post.id}`)}
                      className="px-3 py-1.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={async () => {
                        if (confirm('Deseja deletar esta publicação?')) {
                          await deletePost(post.id);
                          await fetchPosts();
                        }
                      }}
                      className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-bold hover:bg-red-600 transition-colors"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              );
            })}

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
        )}
      </div>
    </div>
  );
};

export default ProfileView;
