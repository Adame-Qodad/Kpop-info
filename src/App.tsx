import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import HistoryPage from './pages/HistoryPage'
import MembersPage from './pages/MembersPage'
import MemberDetailPage from './pages/MemberDetailPage'
import KpopPage from './pages/KpopPage'
import DiscographyPage from './pages/DiscographyPage'
import GalleryPage from './pages/GalleryPage'
import BT21Page from './pages/BT21Page'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')
export default function App() {
  return (
    <BrowserRouter basename={basename || undefined}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="histoire" element={<HistoryPage />} />
          <Route path="membres" element={<MembersPage />} />
          <Route path="membres/:id" element={<MemberDetailPage />} />
          <Route path="kpop" element={<KpopPage />} />
          <Route path="discographie" element={<DiscographyPage />} />
          <Route path="galerie" element={<GalleryPage />} />
          <Route path="bt21" element={<BT21Page />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
