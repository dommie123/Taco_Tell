import React from 'react';
import { Router, NavDrawer } from '../nav';

import './App.css';

function App() {
	return (
		<div className="App">			
			<Router>
				<NavDrawer />
			</Router>
		</div>
	);
}

export default App;
