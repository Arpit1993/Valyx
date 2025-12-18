import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import { ROUTES } from '../constants/appConstants';

const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path={ROUTES.HOME} element={<Home />} />
        </Routes>
    );
};

export default AppRoutes;
