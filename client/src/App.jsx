import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LearningProvider } from './context/LearningContext'
import Navbar from './components/Navbar'
import OfflineBanner from './components/OfflineBanner'
import ProtectedRoute from './components/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import CatalogPage from './pages/CatalogPage'
import LessonReaderPage from './pages/LessonReaderPage'
import QuizPracticePage from './pages/QuizPracticePage'
import StudentDashboardPage from './pages/StudentDashboardPage'
import EducatorAdminPage from './pages/EducatorAdminPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function Layout({ children }) {
  return <><Navbar /><OfflineBanner /><main>{children}</main></>
}

export default function App() {
  return (
    <AuthProvider>
      <LearningProvider>
        <Routes>
          <Route path="/" element={<Layout><LandingPage /></Layout>} />
          <Route path="/catalog" element={<Layout><CatalogPage /></Layout>} />
          <Route path="/catalog/:courseId" element={<Layout><CatalogPage /></Layout>} />
          <Route path="/lesson/:lessonId" element={<Layout><LessonReaderPage /></Layout>} />
          <Route path="/quiz/:lessonId" element={<Layout><QuizPracticePage /></Layout>} />
          <Route path="/login" element={<Layout><LoginPage /></Layout>} />
          <Route path="/register" element={<Layout><RegisterPage /></Layout>} />
          <Route path="/dashboard" element={<Layout><ProtectedRoute><StudentDashboardPage /></ProtectedRoute></Layout>} />
          <Route path="/educator" element={<Layout><ProtectedRoute roles={['EDUCATOR','ADMIN']}><EducatorAdminPage /></ProtectedRoute></Layout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LearningProvider>
    </AuthProvider>
  )
}
