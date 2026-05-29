import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import 'remixicon/fonts/remixicon.css'

const Start = React.lazy(() => import('./pages/Start'))
const UserLogin = React.lazy(() => import('./pages/UserLogin'))
const UserSignup = React.lazy(() => import('./pages/UserSignup'))
const Captainlogin = React.lazy(() => import('./pages/Captainlogin'))
const CaptainSignup = React.lazy(() => import('./pages/CaptainSignup'))
const Home = React.lazy(() => import('./pages/Home'))
const UserProtectWrapper = React.lazy(() => import('./pages/UserProtectWrapper'))
const UserLogout = React.lazy(() => import('./pages/UserLogout'))
const CaptainHome = React.lazy(() => import('./pages/CaptainHome'))
const CaptainProtectWrapper = React.lazy(() => import('./pages/CaptainProtectWrapper'))
const CaptainLogout = React.lazy(() => import('./pages/CaptainLogout'))
const Riding = React.lazy(() => import('./pages/Riding'))
const CaptainRiding = React.lazy(() => import('./pages/CaptainRiding'))

const App = () => {

  return (
    <div>
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
        <Routes>
          <Route path='/' element={<Start />} />
          <Route path='/login' element={<UserLogin />} />
          <Route path='/riding' element={<Riding />} />
          <Route path='/captain-riding' element={<CaptainRiding />} />

          <Route path='/signup' element={<UserSignup />} />
          <Route path='/captain-login' element={<Captainlogin />} />
          <Route path='/captain-signup' element={<CaptainSignup />} />
          <Route path='/home'
            element={
              <UserProtectWrapper>
                <Home />
              </UserProtectWrapper>
            } />
          <Route path='/user/logout'
            element={<UserProtectWrapper>
              <UserLogout />
            </UserProtectWrapper>
            } />
          <Route path='/captain-home' element={
            <CaptainProtectWrapper>
              <CaptainHome />
            </CaptainProtectWrapper>

          } />
          <Route path='/captain/logout' element={
            <CaptainProtectWrapper>
              <CaptainLogout />
            </CaptainProtectWrapper>
          } />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App