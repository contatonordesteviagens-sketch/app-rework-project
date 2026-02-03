import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-border bg-card">
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1">
                        <h3 className="text-xl font-black mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            B2bico ⭐
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            Marketplace digital para profissionais e empresas.
                        </p>
                    </div>

                    {/* Links Rápidos */}
                    <div>
                        <h4 className="text-sm font-black uppercase text-foreground mb-3">Links Rápidos</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Feed
                                </Link>
                            </li>
                            <li>
                                <Link to="/create" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Criar Publicação
                                </Link>
                            </li>
                            <li>
                                <Link to="/challenges" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Desafios
                                </Link>
                            </li>
                            <li>
                                <Link to="/credits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Comprar Créditos
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-sm font-black uppercase text-foreground mb-3">Legal</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Termos de Uso
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Política de Privacidade
                                </Link>
                            </li>
                            <li>
                                <a href="mailto:contato@b2bico.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Contato
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-sm font-black uppercase text-foreground mb-3">Redes Sociais</h4>
                        <div className="flex gap-3">
                            <a
                                href="https://instagram.com/b2bico"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://twitter.com/b2bico"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-colors"
                                aria-label="Twitter"
                            >
                                <Twitter size={18} />
                            </a>
                            <a
                                href="https://linkedin.com/company/b2bico"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-6 border-t border-border">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-muted-foreground">
                            © {currentYear} B2bico. Todos os direitos reservados.
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Feito com 💜 no Brasil
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
