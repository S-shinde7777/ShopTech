// import React from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Sidebar from './component/Sidebar'

// import Category from './component/Category'
// import Product from './component/Product'
// import Banner from './component/Banner'
// import Users from './component/User'
// import Dashboard from './component/Dashboard'
// import AdminLogin from './component/AdminLogin'

// const App = () => {
//   return (
//     <BrowserRouter>
//       <div className="flex">
//         <Sidebar />
//         <main className="flex-1 sm:ml-64 min-h-screen bg-gray-50">
//           <Routes>
//             <Route path='/' element={<Dashboard />} />
//             <Route path='/Category' element={<Category />} />
//             <Route path='/login' element={<AdminLogin />} />
//             <Route path='/Product' element={<Product />} />
//             <Route path='/Banner' element={<Banner />} />
//             <Route path='/Users' element={<Users />} />
//           </Routes>
//         </main>
//       </div>
//     </BrowserRouter>
//   )
// }

// export default App

import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './component/Sidebar'

import Dashboard from './component/Dashboard'
import Category from './component/Category'
import Product from './component/Product'
import Banner from './component/Banner'
import Users from './component/User'
import AdminLogin from './component/AdminLogin'
import NotFound from './component/NotFound'

// Ek chhota component banate hain jo location check karega
const Layout = () => {
  const location = useLocation();
  
  // Agar current path '/login' hai, toh Sidebar show nahi hoga
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="flex">
      {!isLoginPage && <Sidebar />}
      <main className={`flex-1 min-h-screen bg-gray-50 ${!isLoginPage ? 'sm:ml-64' : ''}`}>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/Category' element={<Category />} />
          <Route path='/Product' element={<Product />} />
          <Route path='/Banner' element={<Banner />} />
          <Route path='/Users' element={<Users />} />
          <Route path='/login' element={<AdminLogin />} />
          <Route path='*' element={<NotFound/>} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App