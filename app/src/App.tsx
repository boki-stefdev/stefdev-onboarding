import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LandingPage } from './pages/LandingPage'
import { LessonPage } from './pages/LessonPage'
import { HowWeWorkPage } from './pages/HowWeWorkPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/:track/:slug" element={<LessonPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
