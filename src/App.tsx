import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { OnboardingProvider } from '@/context/OnboardingContext';
import { ProtectedRoute, RoleGuard } from '@/components/common/ProtectedRoute';
import PublicLayout from '@/layouts/PublicLayout';
import UserLayout from '@/layouts/UserLayout';
import SpecialistLayout from '@/layouts/SpecialistLayout';
import AdminLayout from '@/layouts/AdminLayout';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const LandingPage = lazy(() => import('@/pages/public/LandingPage'));
const SpecialistsPage = lazy(() => import('@/pages/public/SpecialistsPage'));
const SpecialistDetailPage = lazy(() => import('@/pages/public/SpecialistDetailPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('@/pages/auth/ResetPasswordPage'));
const EmailVerificationPage = lazy(() => import('@/pages/auth/EmailVerificationPage'));

const UserDashboard = lazy(() => import('@/pages/user/UserDashboard'));
const UserProfile = lazy(() => import('@/pages/user/UserProfile'));
const UserAppointments = lazy(() => import('@/pages/user/UserAppointments'));
const AppointmentDetailPage = lazy(() => import('@/pages/user/AppointmentDetailPage'));
const UserPlans = lazy(() => import('@/pages/user/UserPlans'));
const UserWorkouts = lazy(() => import('@/pages/user/UserWorkouts'));
const UserNutrition = lazy(() => import('@/pages/user/UserNutrition'));
const UserPhysiotherapy = lazy(() => import('@/pages/user/UserPhysiotherapy'));
const UserProgress = lazy(() => import('@/pages/user/UserProgress'));
const UserMessages = lazy(() => import('@/pages/user/UserMessages'));
const UserNotifications = lazy(() => import('@/pages/user/UserNotifications'));
const UserSettings = lazy(() => import('@/pages/user/UserSettings'));
const VideoCallPage = lazy(() => import('@/pages/user/VideoCallPage'));
const OnboardingPage = lazy(() => import('@/pages/user/OnboardingPage'));
const HealthAssessmentPage = lazy(() => import('@/pages/user/HealthAssessmentPage'));
const RecommendationsPage = lazy(() => import('@/pages/user/RecommendationsPage'));
const NearbyHealthcarePage = lazy(() => import('@/pages/user/NearbyHealthcarePage'));
const BookingPage = lazy(() => import('@/pages/user/BookingPage'));
const FavoritesPage = lazy(() => import('@/pages/user/FavoritesPage'));
const HealthProfilePage = lazy(() => import('@/pages/user/HealthProfilePage'));
const ConsultationsPage = lazy(() => import('@/pages/user/ConsultationsPage'));

const SpecialistDashboard = lazy(() => import('@/pages/specialist/SpecialistDashboard'));
const SpecialistPatients = lazy(() => import('@/pages/specialist/SpecialistPatients'));
const PatientDetailPage = lazy(() => import('@/pages/specialist/PatientDetailPage'));
const SpecialistAppointments = lazy(() => import('@/pages/specialist/SpecialistAppointments'));
const SpecialistPlans = lazy(() => import('@/pages/specialist/SpecialistPlans'));
const SpecialistMessages = lazy(() => import('@/pages/specialist/SpecialistMessages'));
const SpecialistProfile = lazy(() => import('@/pages/specialist/SpecialistProfile'));

const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers'));
const AdminSpecialists = lazy(() => import('@/pages/admin/AdminSpecialists'));
const AdminAppointments = lazy(() => import('@/pages/admin/AdminAppointments'));
const AdminStatistics = lazy(() => import('@/pages/admin/AdminStatistics'));
const AdminSettings = lazy(() => import('@/pages/admin/AdminSettings'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <LoadingSpinner size="lg" />
    </div>
  );
}

const userRoles = ['USER', 'DOCTOR', 'PHYSIOTHERAPIST', 'NUTRITIONIST', 'GYM_TRAINER'] as const;
const specialistRoles = ['DOCTOR', 'PHYSIOTHERAPIST', 'NUTRITIONIST', 'GYM_TRAINER'] as const;

function App() {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
              <Route path="/specialists" element={<PublicLayout><SpecialistsPage /></PublicLayout>} />
              <Route path="/specialists/:id" element={<PublicLayout><SpecialistDetailPage /></PublicLayout>} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/verify-email" element={<EmailVerificationPage />} />

              {/* Onboarding & assessment routes (authenticated) */}
              <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
              <Route path="/health-assessment" element={<ProtectedRoute><HealthAssessmentPage /></ProtectedRoute>} />
              <Route path="/recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
              <Route path="/nearby-healthcare" element={<ProtectedRoute><NearbyHealthcarePage /></ProtectedRoute>} />
              <Route path="/book/:id" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />

              {/* User routes */}
              <Route path="/dashboard" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserDashboard /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserProfile /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/appointments" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserAppointments /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/appointments/:id" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><AppointmentDetailPage /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/plans" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserPlans /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/workouts" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserWorkouts /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/nutrition" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserNutrition /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/physiotherapy" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserPhysiotherapy /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/progress" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserProgress /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/messages" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserMessages /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles, 'ADMIN']}><UserLayout><UserNotifications /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><UserSettings /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/favorites" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><FavoritesPage /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/patient-details" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><HealthProfilePage /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/health-profile" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><HealthProfilePage /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/consultations" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><UserLayout><ConsultationsPage /></UserLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/consultation/:appointmentId" element={<ProtectedRoute><RoleGuard allowedRoles={[...userRoles]}><VideoCallPage /></RoleGuard></ProtectedRoute>} />

              {/* Specialist routes */}
              <Route path="/specialist/dashboard" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><SpecialistDashboard /></SpecialistLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/specialist/patients" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><SpecialistPatients /></SpecialistLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/specialist/patients/:id" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><PatientDetailPage /></SpecialistLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/specialist/appointments" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><SpecialistAppointments /></SpecialistLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/specialist/plans" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><SpecialistPlans /></SpecialistLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/specialist/messages" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><SpecialistMessages /></SpecialistLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/specialist/profile" element={<ProtectedRoute><RoleGuard allowedRoles={[...specialistRoles]}><SpecialistLayout><SpecialistProfile /></SpecialistLayout></RoleGuard></ProtectedRoute>} />

              {/* Admin routes */}
              <Route path="/admin" element={<ProtectedRoute><RoleGuard allowedRoles={['ADMIN']}><AdminLayout><AdminDashboard /></AdminLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute><RoleGuard allowedRoles={['ADMIN']}><AdminLayout><AdminUsers /></AdminLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/admin/specialists" element={<ProtectedRoute><RoleGuard allowedRoles={['ADMIN']}><AdminLayout><AdminSpecialists /></AdminLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/admin/appointments" element={<ProtectedRoute><RoleGuard allowedRoles={['ADMIN']}><AdminLayout><AdminAppointments /></AdminLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/admin/statistics" element={<ProtectedRoute><RoleGuard allowedRoles={['ADMIN']}><AdminLayout><AdminStatistics /></AdminLayout></RoleGuard></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute><RoleGuard allowedRoles={['ADMIN']}><AdminLayout><AdminSettings /></AdminLayout></RoleGuard></ProtectedRoute>} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </OnboardingProvider>
    </AuthProvider>
  );
}

export default App;
