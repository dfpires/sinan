import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout as LayoutIcon, FilePlus, Home } from 'lucide-react';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.container}>
                    <div className={styles.logo}>
                        <LayoutIcon size={24} color="var(--surface-color)" />
                        <h1>SINAN <span className={styles.subtitle}>Antirrábico</span></h1>
                    </div>
                    <nav className={styles.nav}>
                        <Link to="/" className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}>
                            <Home size={18} />
                            Dashboard
                        </Link>
                        <Link to="/new" className={`${styles.navLink} ${location.pathname === '/new' ? styles.active : ''}`}>
                            <FilePlus size={18} />
                            Nova Ficha
                        </Link>
                    </nav>
                </div>
            </header>
            <main className={styles.main}>
                {children}
            </main>
            <footer className={styles.footer}>
                <p>© 2026 Ministério da Saúde - Sistema de Informação de Agravos de Notificação</p>
            </footer>
        </div>
    );
};

export default Layout;
