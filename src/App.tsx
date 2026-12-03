import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home5Page from "@/pages/Home5Page";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import ResourcesPage from "@/pages/ResourcesPage";
import ClaudeSkillsPage from "@/pages/ClaudeSkillsPage";
import AiWebsitesPage from "@/pages/AiWebsitesPage";
import LeadGenerationPage from "@/pages/LeadGenerationPage";
import EmailMarketingPage from "@/pages/EmailMarketingPage";
import PortfolioWorkPage from "@/pages/PortfolioWorkPage";
import ProjectPage from "@/pages/ProjectPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import RoadmapPage from "@/pages/RoadmapPage";
import AiEngineerRoadmapPage from "@/pages/AiEngineerRoadmapPage";
import InstagramClientsPage from "@/pages/InstagramClientsPage";
import { PrivacyPage, TermsPage } from "@/pages/LegalPages";
import AdminEntriesPage from "@/pages/AdminEntriesPage";
import { GateProvider } from "@/lib/gate";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <GateProvider>
    <Routes>
      <Route element={<MainLayout headerStyle={5} footerStyle={5} />}>
        <Route path="/" element={<Home5Page />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/claude-skills" element={<ClaudeSkillsPage />} />
        <Route path="/ai-websites" element={<AiWebsitesPage />} />
        <Route path="/lead-generation" element={<LeadGenerationPage />} />
        <Route path="/email-marketing" element={<EmailMarketingPage />} />
        <Route path="/get-clients-with-instagram" element={<InstagramClientsPage />} />
        <Route path="/90-days-roadmap" element={<RoadmapPage />} />
        <Route path="/ai-engineer-roadmap" element={<AiEngineerRoadmapPage />} />
        <Route path="/portfolio" element={<PortfolioWorkPage />} />
        <Route path="/portfolio/:slug" element={<ProjectPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Route>

      <Route element={<MainLayout headerStyle={2} footerStyle={2} />}>
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin/entries" element={<AdminEntriesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Legacy template URLs */}
      <Route path="/contact-1" element={<Navigate to="/contact" replace />} />
      <Route path="/contact-2" element={<Navigate to="/contact" replace />} />
      <Route path="/index-dark" element={<Navigate to="/" replace />} />
      <Route path="/index-5" element={<Navigate to="/" replace />} />
      <Route path="/index-5-dark" element={<Navigate to="/" replace />} />
    </Routes>
    </GateProvider>
  );
}
