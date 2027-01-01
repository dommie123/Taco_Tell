import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { AddEmployee, Employees } from '../../components/feature';

// const router = createBrowserRouter([
//     {
//         path: "/",
//         element: (
//             <>
//                 <Employees />
//             </>
//         )
//     },
//     {
//         path: "/add_employee",
//         element: <AddEmployee onEmployeeCreated={(employee) => { console.log(`Employee ${employee.first_name} ${employee.last_name}, ID: ${employee.employee_id} Phone Number: ${employee.phone} created!`)}} />
//     }
// ]);

export function Router({children}) {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<><Employees /></>} />
                <Route 
                    path='/add_employee' 
                    element={
                        <AddEmployee 
                            onEmployeeCreated={
                                (employee) => { 
                                    console.log(`Employee ${employee.first_name} ${employee.last_name}, ID: ${employee.employee_id} Phone Number: ${employee.phone} created!`)
                                }
                            } 
                        />
                        }
                    />
            </Routes>
            {children}
        </BrowserRouter>
    )
}