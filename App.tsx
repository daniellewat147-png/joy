import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { useAuthStore } from '@/store/authStore';

// Layouts
import MainLayout from '@/components/layouts/MainLayout';
import AuthLayout from '@/components/layouts/AuthLayout';

// Pages
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';
import VerifyOTP from '@/pages/auth/VerifyOTP';

// Dashboard
import Dashboard from '@/pages/dashboard/Dashboard';

// Students
import StudentsList from '@/pages/students/StudentsList';
import StudentDetail from '@/pages/students/StudentDetail';
import StudentForm from '@/pages/students/StudentForm';

// Teachers
import TeachersList from '@/pages/teachers/TeachersList';
import TeacherDetail from '@/pages/teachers/TeacherDetail';
import TeacherForm from '@/pages/teachers/TeacherForm';

// Classes
import ClassesList from '@/pages/classes/ClassesList';
import ClassDetail from '@/pages/classes/ClassDetail';
import ClassForm from '@/pages/classes/ClassForm';

// Subjects
import SubjectsList from '@/pages/subjects/SubjectsList';
import SubjectForm from '@/pages/subjects/SubjectForm';

// Academics
import MarksEntry from '@/pages/academics/MarksEntry';
import ReportCards from '@/pages/academics/ReportCards';

// Finance
import FeeStructures from '@/pages/finance/FeeStructures';
import Payments from '@/pages/finance/Payments';
import PaymentForm from '@/pages/finance/PaymentForm';

// Attendance
import AttendanceMark from '@/pages/attendance/AttendanceMark';
import AttendanceReport from '@/pages/attendance/AttendanceReport';

// Library
import LibraryBooks from '@/pages/library/LibraryBooks';
import LibraryLoans from '@/pages/library/LibraryLoans';

// Inventory
import InventoryList from '@/pages/inventory/InventoryList';

// Timetable
import TimetableView from '@/pages/timetable/TimetableView';
import TimetableForm from '@/pages/timetable/TimetableForm';

// Announcements
import Announcements from '@/pages/announcements/Announcements';

// Reports
import Reports from '@/pages/reports/Reports';

// Users
import UsersList from '@/pages/users/UsersList';

// Settings
import Settings from '@/pages/settings/Settings';
import Profile from '@/pages/profile/Profile';

// Create Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Public Route Component (redirect if authenticated)
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
            <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />
            <Route path="/verify-otp" element={<PublicRoute><VerifyOTP /></PublicRoute>} />
          </Route>

          {/* Protected Routes */}
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            {/* Students */}
            <Route path="/students" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <StudentsList />
              </ProtectedRoute>
            } />
            <Route path="/students/new" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <StudentForm />
              </ProtectedRoute>
            } />
            <Route path="/students/:id" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <StudentDetail />
              </ProtectedRoute>
            } />
            <Route path="/students/:id/edit" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <StudentForm />
              </ProtectedRoute>
            } />

            {/* Teachers */}
            <Route path="/teachers" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <TeachersList />
              </ProtectedRoute>
            } />
            <Route path="/teachers/new" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <TeacherForm />
              </ProtectedRoute>
            } />
            <Route path="/teachers/:id" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <TeacherDetail />
              </ProtectedRoute>
            } />
            <Route path="/teachers/:id/edit" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <TeacherForm />
              </ProtectedRoute>
            } />

            {/* Classes */}
            <Route path="/classes" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <ClassesList />
              </ProtectedRoute>
            } />
            <Route path="/classes/new" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <ClassForm />
              </ProtectedRoute>
            } />
            <Route path="/classes/:id" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <ClassDetail />
              </ProtectedRoute>
            } />
            <Route path="/classes/:id/edit" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <ClassForm />
              </ProtectedRoute>
            } />

            {/* Subjects */}
            <Route path="/subjects" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <SubjectsList />
              </ProtectedRoute>
            } />
            <Route path="/subjects/new" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <SubjectForm />
              </ProtectedRoute>
            } />
            <Route path="/subjects/:id/edit" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <SubjectForm />
              </ProtectedRoute>
            } />

            {/* Academics */}
            <Route path="/academics/marks" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <MarksEntry />
              </ProtectedRoute>
            } />
            <Route path="/academics/report-cards" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <ReportCards />
              </ProtectedRoute>
            } />

            {/* Finance */}
            <Route path="/finance/fees" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT']}>
                <FeeStructures />
              </ProtectedRoute>
            } />
            <Route path="/finance/payments" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT']}>
                <Payments />
              </ProtectedRoute>
            } />
            <Route path="/finance/payments/new" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT']}>
                <PaymentForm />
              </ProtectedRoute>
            } />

            {/* Attendance */}
            <Route path="/attendance/mark" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <AttendanceMark />
              </ProtectedRoute>
            } />
            <Route path="/attendance/reports" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <AttendanceReport />
              </ProtectedRoute>
            } />

            {/* Library */}
            <Route path="/library/books" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <LibraryBooks />
              </ProtectedRoute>
            } />
            <Route path="/library/loans" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <LibraryLoans />
              </ProtectedRoute>
            } />

            {/* Inventory */}
            <Route path="/inventory" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <InventoryList />
              </ProtectedRoute>
            } />

            {/* Timetable */}
            <Route path="/timetable" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER']}>
                <TimetableView />
              </ProtectedRoute>
            } />
            <Route path="/timetable/new" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <TimetableForm />
              </ProtectedRoute>
            } />

            {/* Announcements */}
            <Route path="/announcements" element={
              <ProtectedRoute>
                <Announcements />
              </ProtectedRoute>
            } />

            {/* Reports */}
            <Route path="/reports" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT', 'TEACHER']}>
                <Reports />
              </ProtectedRoute>
            } />

            {/* Users */}
            <Route path="/users" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <UsersList />
              </ProtectedRoute>
            } />

            {/* Settings */}
            <Route path="/settings" element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'SCHOOL_ADMIN']}>
                <Settings />
              </ProtectedRoute>
            } />

            {/* Profile */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

export default App;