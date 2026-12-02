import { Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './routes/PrivateRoute'

import './styles/App.css'

import AuthScreen from './features/auth/pages/auth-screen/auth-screen'
import HomeScreen from './features/home/pages/home-screen/home-screen'
import ProjectsScreen from './features/projects/pages/projects-screen'
import NewProjectScreen from './features/projects/pages/new-project-screen'
import ClientsScreen from './features/clients/pages/clients-screen'
import TimelineScreen from './features/timeline/pages/timeline-screen'
import FinanceScreen from './features/finance/pages/finance-screen'
import ProjectSettingsScreen from './features/settings/pages/project-settings-screen'

function App() {

  return (
    <>
      <Routes>
        <Route path='/*' element={<AuthScreen />} />
        
        <Route element={<PrivateRoute />}>
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path='/home' element={<HomeScreen />} />
          <Route path='/projects' element={<ProjectsScreen />} />
          <Route path='/finance' element={<FinanceScreen />} />
          <Route path='/createproject' element={<NewProjectScreen />} />
          <Route path='/projectsettings' element={<ProjectSettingsScreen />} />
          <Route path='/clients' element={<ClientsScreen />} />
          <Route path='/timeline' element={<TimelineScreen />} />
        </Route>
      
      </Routes>
    </>
  )
}

export default App
