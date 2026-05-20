import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { EventsProvider } from './context/EventsContext';
import { ProtectedRoute, OrganizerRoute } from './components/layout/RouteGuards';
import { PageSpinner } from './components/ui/Spinner';

// Landing pages
const HomePage = lazy(() => import('./pages/landing/HomePage'));
const AboutPage = lazy(() => import('./pages/landing/AboutPage'));
const OrganizersPage = lazy(() => import('./pages/landing/OrganizersPage'));
const BlogPage = lazy(() => import('./pages/landing/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/landing/BlogPostPage'));

// Auth pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const SignupPage = lazy(() => import('./pages/auth/SignupPage'));

// App pages
const ExplorePage = lazy(() => import('./pages/app/ExplorePage'));
const EventDetailPage = lazy(() => import('./pages/app/EventDetailPage'));
const CreateEventPage = lazy(() => import('./pages/app/CreateEventPage'));
const ProfilePage = lazy(() => import('./pages/app/ProfilePage'));
const SettingsPage = lazy(() => import('./pages/app/SettingsPage'));

// Dashboard pages
const DashboardHome = lazy(() => import('./pages/dashboard/DashboardHome'));
const MyEventsPage = lazy(() => import('./pages/dashboard/MyEventsPage'));
const EventAnalyticsPage = lazy(() => import('./pages/dashboard/EventAnalyticsPage'));
const PromotePage = lazy(() => import('./pages/dashboard/PromotePage'));

// 404
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <AuthProvider>
      <EventsProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: { fontFamily: 'DM Sans, sans-serif', borderRadius: '12px', fontSize: '14px' },
              success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
              error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
            }}
          />
          <Suspense fallback={<PageSpinner />}>
            <Routes>
              {/* Public */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/for-organizers" element={<OrganizersPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              {/* Protected — must come before :id to avoid conflict */}
              <Route path="/events/create" element={<ProtectedRoute><CreateEventPage /></ProtectedRoute>} />
              <Route path="/events/:id/edit" element={<ProtectedRoute><CreateEventPage editMode /></ProtectedRoute>} />
              <Route path="/events/:id" element={<ProtectedRoute><EventDetailPage /></ProtectedRoute>} />
              <Route path="/explore" element={<ProtectedRoute><ExplorePage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

              {/* Organizer Dashboard */}
              <Route path="/dashboard" element={<OrganizerRoute><DashboardHome /></OrganizerRoute>} />
              <Route path="/dashboard/events" element={<OrganizerRoute><MyEventsPage /></OrganizerRoute>} />
              <Route path="/dashboard/events/:id" element={<OrganizerRoute><EventAnalyticsPage /></OrganizerRoute>} />
              <Route path="/dashboard/promote" element={<OrganizerRoute><PromotePage /></OrganizerRoute>} />

              {/* 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </EventsProvider>
    </AuthProvider>
  );
}
