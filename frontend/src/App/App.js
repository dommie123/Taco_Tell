import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { IconButton } from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';

import { setNavDrawerOpen } from '../slices/globalSlice';

import { Router, NavDrawer } from '../nav';

import { ReactComponent as TacoTellIcon } from '../assets/tt_logo.svg';

import './App.css';

function App() {
	// const determineHeaderTitleFromLocation = () => {
	// 	switch (window.location.pathname) {
	// 		case "/":
	// 			return "Dashboard";
	// 		case "/add_employee":
	// 			return "Add New Employee";
	// 		default:
	// 			return "Oops!";
	// 	}
	// }

	const headerTitle = useSelector(state => state.global.headerTitle);
	const dispatch = useDispatch();

	const handleOpenNavDrawer = () => {
		dispatch(setNavDrawerOpen(true));
	}

	return (
		<div className="App">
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
			
			<Router>
				{/* <Drawer
					isOpen={drawerOpen}
					onClose={handleCloseDrawer}
					// onItemSelect={(item) => { navigate(`${item.props.value}`)}}
				>
					<div value=""><DashboardIcon style={{ paddingRight: "10px" }} /><p className="left-align important">Dashboard</p></div>
					<div value="add_employee"><PersonAddAlt1Icon style={{ paddingRight: "10px" }} /><p className="left-align important">Add Employee</p></div>
				</Drawer> */}
				<NavDrawer />
			</Router>
		</div>
	);
}

export default App;
