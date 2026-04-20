import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { SimpleAppProvider } from './context/SimpleAppContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Login from './pages/Login';
import Welcome from './pages/Welcome';
import Analytics from './pages/Analytics';
import AssignedTasks from './pages/AssignedTasks';
import AssignTraining from './pages/AssignTraining';
import Chatbot from './pages/Chatbot';
import DigitalTwin from './pages/DigitalTwin';
import DomainPreferences from './pages/DomainPreferences';
import EmergencyAssistance from './pages/EmergencyAssistance';
import EnhancedChatbot from './pages/EnhancedChatbot';
import ExpertDashboard from './pages/ExpertDashboard';
import Feedback from './pages/Feedback';
import FeedbackAnalysis from './pages/FeedbackAnalysis';
import HomeServices from './pages/HomeServices';
import ImmediateHelp from './pages/ImmediateHelp';
import KnowledgeCapture from './pages/KnowledgeCapture';
import KnowledgeCaptureWizard from './pages/KnowledgeCaptureWizard';
import KnowledgeContribution from './pages/KnowledgeContribution';
import KnowledgeReview from './pages/KnowledgeReview';
import KnowledgeSearch from './pages/KnowledgeSearch';
import KnowledgeWizard from './pages/KnowledgeWizard';
import Notifications from './pages/Notifications';
import PerformanceMonitoring from './pages/PerformanceMonitoring';
import Profile from './pages/Profile';
import QuerySection from './pages/QuerySection';
import QuizAssessment from './pages/QuizAssessment';
import RaiseIssue from './pages/RaiseIssue';
import RealTimeAssistance from './pages/RealTimeAssistance';
import ReportsInsights from './pages/ReportsInsights';
import ServiceTracking from './pages/ServiceTracking';
import SolutionValidation from './pages/SolutionValidation';
import TaskMonitoring from './pages/TaskMonitoring';
import TechnicianPerformance from './pages/TechnicianPerformance';
import TrainingKnowledgeTransfer from './pages/TrainingKnowledgeTransfer';
import TrainingPortal from './pages/TrainingPortal';
import TrainingPortalNew from './pages/TrainingPortalNew';
import TrainingSkillLearning from './pages/TrainingSkillLearning';
import UploadWorkReport from './pages/UploadWorkReport';
import ValidateSolutions from './pages/ValidateSolutions';
import WorkerLocation from './pages/WorkerLocation';
import KnowledgeBaseControl from './pages/admin/KnowledgeBaseControl';
import ReportsAnalytics from './pages/admin/ReportsAnalytics';
import SystemMonitoring from './pages/admin/SystemMonitoring';
import UserRoleManagement from './pages/admin/UserRoleManagement';
import EmergencyEscalationControl from './pages/admin/EmergencyEscalationControl';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(() => {
    const token = localStorage.getItem('token');
    return !!token;
  });

  const [userRole, setUserRole] = React.useState(() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user).role : '';
  });

  // Wrapper component for protected pages
  const ProtectedPage = ({ component: Component }) => (
    <ProtectedRoute isLoggedIn={isLoggedIn}>
      <Component userRole={userRole} setIsLoggedIn={setIsLoggedIn} />
    </ProtectedRoute>
  );

  return (
    <ThemeProvider>
      <LanguageProvider>
        <SimpleAppProvider>
          <Router>
            <Routes>
              {/* WELCOME PAGE - Landing page */}
              <Route path="/welcome" element={<Welcome />} />

              {/* LOGIN PAGE */}
              <Route
                path="/login"
                element={
                  <Login
                    setIsLoggedIn={setIsLoggedIn}
                    setUserRole={setUserRole}
                  />
                }
              />

              {/* REGISTER PAGE */}
              <Route path="/register" element={<Registration />} />

              {/* DEFAULT → WELCOME */}
              <Route path="/" element={<Navigate to="/welcome" />} />

              {/* DASHBOARD (Protected) */}
              <Route path="/dashboard" element={<ProtectedPage component={Dashboard} />} />

              {/* ANALYTICS (Protected) */}
              <Route path="/analytics" element={<ProtectedPage component={Analytics} />} />

              {/* ASSIGNED TASKS (Protected) */}
              <Route path="/assigned-tasks" element={<ProtectedPage component={AssignedTasks} />} />

              {/* ASSIGN TRAINING (Protected) */}
              <Route path="/assign-training" element={<ProtectedPage component={AssignTraining} />} />

              {/* CHATBOT (Protected) */}
              <Route path="/chatbot" element={<ProtectedPage component={Chatbot} />} />

              {/* DIGITAL TWIN (Protected) */}
              <Route path="/digital-twin" element={<ProtectedPage component={DigitalTwin} />} />

              {/* DOMAIN PREFERENCES (Protected) */}
              <Route path="/domain-preferences" element={<ProtectedPage component={DomainPreferences} />} />

              {/* EMERGENCY ASSISTANCE (Protected) */}
              <Route path="/emergency-assistance" element={<ProtectedPage component={EmergencyAssistance} />} />

              {/* ENHANCED CHATBOT (Protected) */}
              <Route path="/enhanced-chatbot" element={<ProtectedPage component={EnhancedChatbot} />} />

              {/* EXPERT DASHBOARD (Protected) */}
              <Route path="/expert-dashboard" element={<ProtectedPage component={ExpertDashboard} />} />

              {/* FEEDBACK (Protected) */}
              <Route path="/feedback" element={<ProtectedPage component={Feedback} />} />

              {/* FEEDBACK ANALYSIS (Protected) */}
              <Route path="/feedback-analysis" element={<ProtectedPage component={FeedbackAnalysis} />} />

              {/* HOME SERVICES (Protected) */}
              <Route path="/home-services" element={<ProtectedPage component={HomeServices} />} />

              {/* IMMEDIATE HELP (Protected) */}
              <Route path="/immediate-help" element={<ProtectedPage component={ImmediateHelp} />} />

              {/* KNOWLEDGE CAPTURE (Protected) */}
              <Route path="/knowledge-capture" element={<ProtectedPage component={KnowledgeCapture} />} />

              {/* KNOWLEDGE CAPTURE WIZARD (Protected) */}
              <Route path="/knowledge-capture-wizard" element={<ProtectedPage component={KnowledgeCaptureWizard} />} />

              {/* KNOWLEDGE CONTRIBUTION (Protected) */}
              <Route path="/knowledge-contribution" element={<ProtectedPage component={KnowledgeContribution} />} />

              {/* KNOWLEDGE REVIEW (Protected) */}
              <Route path="/knowledge-review" element={<ProtectedPage component={KnowledgeReview} />} />

              {/* KNOWLEDGE SEARCH (Protected) */}
              <Route path="/knowledge-search" element={<ProtectedPage component={KnowledgeSearch} />} />

              {/* KNOWLEDGE WIZARD (Protected) */}
              <Route path="/knowledge-wizard" element={<ProtectedPage component={KnowledgeWizard} />} />

              {/* NOTIFICATIONS (Protected) */}
              <Route path="/notifications" element={<ProtectedPage component={Notifications} />} />

              {/* PERFORMANCE MONITORING (Protected) */}
              <Route path="/performance-monitoring" element={<ProtectedPage component={PerformanceMonitoring} />} />

              {/* PROFILE (Protected) */}
              <Route path="/profile" element={<ProtectedPage component={Profile} />} />

              {/* QUERY SECTION (Protected) */}
              <Route path="/query-section" element={<ProtectedPage component={QuerySection} />} />

              {/* QUIZ ASSESSMENT (Protected) */}
              <Route path="/quiz-assessment" element={<ProtectedPage component={QuizAssessment} />} />

              {/* RAISE ISSUE (Protected) */}
              <Route path="/raise-issue" element={<ProtectedPage component={RaiseIssue} />} />

              {/* REAL-TIME ASSISTANCE (Protected) */}
              <Route path="/real-time-assistance" element={<ProtectedPage component={RealTimeAssistance} />} />

              {/* REPORTS & INSIGHTS (Protected) */}
              <Route path="/reports-insights" element={<ProtectedPage component={ReportsInsights} />} />

              {/* SERVICE TRACKING (Protected) */}
              <Route path="/service-tracking" element={<ProtectedPage component={ServiceTracking} />} />

              {/* SOLUTION VALIDATION (Protected) */}
              <Route path="/solution-validation" element={<ProtectedPage component={SolutionValidation} />} />

              {/* TASK MONITORING (Protected) */}
              <Route path="/task-monitoring" element={<ProtectedPage component={TaskMonitoring} />} />

              {/* TECHNICIAN PERFORMANCE (Protected) */}
              <Route path="/technician-performance" element={<ProtectedPage component={TechnicianPerformance} />} />

              {/* TRAINING KNOWLEDGE TRANSFER (Protected) */}
              <Route path="/training-knowledge-transfer" element={<ProtectedPage component={TrainingKnowledgeTransfer} />} />

              {/* TRAINING PORTAL (Protected) */}
              <Route path="/training-portal" element={<ProtectedPage component={TrainingPortal} />} />

              {/* TRAINING PORTAL NEW (Protected) */}
              <Route path="/training-portal-new" element={<ProtectedPage component={TrainingPortalNew} />} />

              {/* TRAINING SKILL LEARNING (Protected) */}
              <Route path="/training-learning" element={<ProtectedPage component={TrainingSkillLearning} />} />

              {/* UPLOAD WORK REPORT (Protected) */}
              <Route path="/upload-report" element={<ProtectedPage component={UploadWorkReport} />} />

              {/* VALIDATE SOLUTIONS (Protected) */}
              <Route path="/validate-solutions" element={<ProtectedPage component={ValidateSolutions} />} />

              {/* WORKER LOCATION (Protected) */}
              <Route path="/worker-location" element={<ProtectedPage component={WorkerLocation} />} />

              {/* ADMIN PAGES */}
              <Route path="/admin/knowledge-base-control" element={<ProtectedPage component={KnowledgeBaseControl} />} />
              <Route path="/admin/reports-analytics" element={<ProtectedPage component={ReportsAnalytics} />} />
              <Route path="/admin/system-monitoring" element={<ProtectedPage component={SystemMonitoring} />} />
              <Route path="/admin/user-role-management" element={<ProtectedPage component={UserRoleManagement} />} />
              <Route path="/admin/emergency-escalation-control" element={<ProtectedPage component={EmergencyEscalationControl} />} />

              {/* Unknown route - redirect to welcome */}
              <Route path="*" element={<Navigate to="/welcome" />} />

            </Routes>
          </Router>
        </SimpleAppProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;