import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import Overview from './pages/Overview';
import Analytics from './pages/Analytics';
import Customers from './pages/Customers';
import Settings from './pages/Settings';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState('Overview');

    const renderPage = () => {
        switch (currentPage) {
            case 'Overview': return <Overview />;
            case 'Analytics': return <Analytics />;
            case 'Customers': return <Customers />;
            case 'Settings': return <Settings />;
            default: return <Overview />;
        }
    };

    return (
        <MainLayout currentPath={currentPage} onNavigate={setCurrentPage}>
            {renderPage()}
        </MainLayout>
    );
};

export default App;
