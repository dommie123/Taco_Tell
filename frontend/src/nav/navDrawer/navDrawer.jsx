import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { setNavDrawerOpen } from '../../slices/globalSlice';
// import { setHeaderTitle } from '../../slices/globalSlice';

import { Drawer } from '../../components/common';

import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';

export const NavDrawer = () => {
    const navigate = useNavigate();
    // const location = useLocation();
    const dispatch = useDispatch();
    const open = useSelector(state => state.global.navDrawerOpen);

	const handleCloseDrawer = () => {
		dispatch(setNavDrawerOpen(false));
	}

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

    // useEffect(() => {
    //     dispatch(setHeaderTitle(determineHeaderTitleFromLocation()));
    //     // eslint-disable-next-line
    // }, [location.pathname])

    return open && (
        <Drawer
            isOpen={true}
            onClose={handleCloseDrawer}
            onItemSelect={(item) => { navigate(`${item.props.value}`)}}
        >
            <div value=""><DashboardIcon style={{ paddingRight: "10px" }} /><p className="left-align important">Dashboard</p></div>
            <div value="add_employee"><PersonAddAlt1Icon style={{ paddingRight: "10px" }} /><p className="left-align important">Add Employee</p></div>
        </Drawer>
    )
}