import React, { useState, useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { IconButton } from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';

import { setNavDrawerOpen } from '../../../slices/globalSlice';

import { ReactComponent as TacoTellIcon } from '../../../assets/tt_logo.svg';

import './header.css';

export const AppHeader = () => {
    const [headerTitle, setHeaderTitle] = useState("Oops!");
	const dispatch = useDispatch();
    const location = useLocation();

    const determineHeaderTitleFromLocation = () => {
		switch (location.pathname) {
			case "/":
				return "Dashboard";
			case "/add_employee":
				return "Add New Employee";
			default:
				return "Oops!";
		}
    }

	const handleOpenNavDrawer = () => {
		dispatch(setNavDrawerOpen(true));
	}

    useLayoutEffect(() => {
        setHeaderTitle(determineHeaderTitleFromLocation());
        // eslint-disable-next-line
    }, [location.pathname])

    return (
        <header className="app-header">
            <div className="app-logo-container">
                <TacoTellIcon width={50} height={50} />
                <h1 className="app-h2">Taco Tell</h1>
            </div>
            <h1 className="app-h1">{headerTitle}</h1>
            <IconButton className="app-menu" onClick={handleOpenNavDrawer}>
                <MenuIcon />
            </IconButton>
        </header>
    )
}