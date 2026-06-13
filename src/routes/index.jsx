import React from 'react';
import { useApp } from '../context/AppContext';

// Shared Utilities
import AccessDenied from '../modules/shared/AccessDenied';

// --- ADMIN MODULE IMPORTS ---
import AdminDashboard from '../modules/admin/AdminDashboard';
import VerificationAuditLog from '../modules/admin/VerificationAuditLog';
import AdminEmployees from '../modules/admin/Employees';
import AdminRotaCalendar from '../modules/admin/RotaCalendar';
import AdminRotaManagement from '../modules/admin/RotaManagement';
import AdminDayNotes from '../modules/admin/DayNotes';
import AdminAttendance from '../modules/admin/Attendance';
import AdminLeave from '../modules/admin/Leave';
import AdminPayroll from '../modules/admin/Payroll';
import AdminReports from '../modules/admin/Reports';
import AdminVisitorTablet from '../modules/admin/VisitorTablet';
import AdminAuditDashboard from '../modules/admin/AuditDashboard';
import AdminObservationManagement from '../modules/admin/ObservationManagement';
import AdminCompetencyManagement from '../modules/admin/CompetencyManagement';
import AdminSettings from '../modules/admin/Settings';
import AdminDocumentTemplates from '../modules/admin/DocumentTemplates';

// --- HR MODULE IMPORTS ---
import HRDashboard from '../modules/hr/HRDashboard';
import HREmployees from '../modules/hr/Employees';
import HRLeave from '../modules/hr/Leave';
import HRPayroll from '../modules/hr/Payroll';
import HRRotaCalendar from '../modules/hr/RotaCalendar';
import HRRotaManagement from '../modules/hr/RotaManagement';
import HRDayNotes from '../modules/hr/DayNotes';
import HRAttendance from '../modules/hr/Attendance';
import HRCompetencyManagement from '../modules/hr/CompetencyManagement';
import HRSettings from '../modules/hr/Settings';
import HRDocumentTemplates from '../modules/hr/DocumentTemplates';

// --- COMPLIANCE MODULE IMPORTS ---
import ComplianceAuditDashboard from '../modules/compliance/AuditDashboard';
import ComplianceRotaCalendar from '../modules/compliance/RotaCalendar';
import ComplianceRotaManagement from '../modules/compliance/RotaManagement';
import ComplianceDayNotes from '../modules/compliance/DayNotes';
import ComplianceAttendance from '../modules/compliance/Attendance';
import ComplianceObservationManagement from '../modules/compliance/ObservationManagement';
import ComplianceCompetencyManagement from '../modules/compliance/CompetencyManagement';
import ComplianceSettings from '../modules/compliance/Settings';

// --- MANAGER MODULE IMPORTS ---
import ManagerDashboard from '../modules/manager/ManagerDashboard';
import DocumentVerification from '../modules/manager/DocumentVerification';
import ManagerEmployees from '../modules/manager/Employees';
import ManagerRotaCalendar from '../modules/manager/RotaCalendar';
import ManagerRotaManagement from '../modules/manager/RotaManagement';
import ManagerDayNotes from '../modules/manager/DayNotes';
import ManagerAttendance from '../modules/manager/Attendance';
import ManagerLeave from '../modules/manager/Leave';
import ManagerPayroll from '../modules/manager/Payroll';
import ManagerAuditDashboard from '../modules/manager/AuditDashboard';
import ManagerObservationManagement from '../modules/manager/ObservationManagement';
import ManagerCompetencyManagement from '../modules/manager/CompetencyManagement';
import ManagerSettings from '../modules/manager/Settings';

// --- EMPLOYEE MODULE IMPORTS ---
import EmployeeDashboard from '../modules/employee/EmployeeDashboard';
import MyDocuments from '../modules/employee/MyDocuments';
import EmployeeRotaCalendar from '../modules/employee/RotaCalendar';
import EmployeeRotaManagement from '../modules/employee/RotaManagement';
import EmployeeDayNotes from '../modules/employee/DayNotes';
import EmployeeAttendance from '../modules/employee/Attendance';
import EmployeeLeave from '../modules/employee/Leave';
import EmployeePayroll from '../modules/employee/Payroll';
import EmployeeObservationManagement from '../modules/employee/ObservationManagement';
import EmployeeCompetencyManagement from '../modules/employee/CompetencyManagement';
import EmployeeSettings from '../modules/employee/Settings';

// --- RECEPTIONIST MODULE IMPORTS ---
import VisitorTablet from '../modules/receptionist/VisitorTablet';
import ReceptionistSettings from '../modules/receptionist/Settings';

export const AppRouter = () => {
  const { currentRole, currentView } = useApp();

  // 1. ADMIN ROLE ROUTING
  if (currentRole === 'Admin') {
    switch (currentView) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'employees':
        return <AdminEmployees />;
      case 'verification-audit-log':
        return <VerificationAuditLog />;
      case 'rota':
        return <AdminRotaCalendar />;
      case 'shift-planning':
        return <AdminRotaManagement />;
      case 'day-notes':
        return <AdminDayNotes />;
      case 'attendance':
        return <AdminAttendance />;
      case 'leave':
        return <AdminLeave />;
      case 'payroll':
        return <AdminPayroll />;
      case 'reports':
        return <AdminReports />;
      case 'visitor-tablet':
        return <AdminVisitorTablet />;
      case 'audits':
        return <AdminAuditDashboard />;
      case 'observation':
        return <AdminObservationManagement />;
      case 'competency':
        return <AdminCompetencyManagement />;
      case 'settings':
        return <AdminSettings />;
      case 'document-templates':
        return <AdminDocumentTemplates />;
      default:
        return <AdminDashboard />;
    }
  }

  // 2. HR ROLE ROUTING
  if (currentRole === 'HR') {
    switch (currentView) {
      case 'dashboard':
        return <HRDashboard />;
      case 'employees':
        return <HREmployees />;
      case 'leave':
        return <HRLeave />;
      case 'payroll':
        return <HRPayroll />;
      case 'rota':
        return <HRRotaCalendar />;
      case 'shift-planning':
        return <HRRotaManagement />;
      case 'day-notes':
        return <HRDayNotes />;
      case 'attendance':
        return <HRAttendance />;
      case 'competency':
        return <HRCompetencyManagement />;
      case 'settings':
        return <HRSettings />;
      case 'document-templates':
        return <HRDocumentTemplates />;
      default:
        return <HRDashboard />;
    }
  }

  // 3. COMPLIANCE OFFICER ROLE ROUTING
  if (currentRole === 'Compliance Officer') {
    switch (currentView) {
      case 'dashboard':
      case 'audits':
        return <ComplianceAuditDashboard />;
      case 'rota':
        return <ComplianceRotaCalendar />;
      case 'shift-planning':
        return <ComplianceRotaManagement />;
      case 'day-notes':
        return <ComplianceDayNotes />;
      case 'attendance':
        return <ComplianceAttendance />;
      case 'observation':
        return <ComplianceObservationManagement />;
      case 'competency':
        return <ComplianceCompetencyManagement />;
      case 'settings':
        return <ComplianceSettings />;
      default:
        return <ComplianceAuditDashboard />;
    }
  }

  // 4. MANAGER ROLE ROUTING
  if (currentRole === 'Manager') {
    switch (currentView) {
      case 'dashboard':
        return <ManagerDashboard />;
      case 'employees':
        return <ManagerEmployees />;
      case 'document-verification':
        return <DocumentVerification />;
      case 'rota':
        return <ManagerRotaCalendar />;
      case 'shift-planning':
        return <ManagerRotaManagement />;
      case 'day-notes':
        return <ManagerDayNotes />;
      case 'attendance':
        return <ManagerAttendance />;
      case 'leave':
        return <ManagerLeave />;
      case 'payroll':
        return <ManagerPayroll />;
      case 'audits':
        return <ManagerAuditDashboard />;
      case 'observation':
        return <ManagerObservationManagement />;
      case 'competency':
        return <ManagerCompetencyManagement />;
      case 'settings':
        return <ManagerSettings />;
      default:
        return <ManagerDashboard />;
    }
  }

  // 5. EMPLOYEE ROLE ROUTING
  if (currentRole === 'Employee') {
    switch (currentView) {
      case 'dashboard':
      case 'employee-dashboard':
        return <EmployeeDashboard />;
      case 'rota':
        return <EmployeeRotaCalendar />;
      case 'shift-planning':
        return <EmployeeRotaManagement />;
      case 'day-notes':
        return <EmployeeDayNotes />;
      case 'attendance':
        return <EmployeeAttendance />;
      case 'my-documents':
        return <MyDocuments />;
      case 'leave':
        return <EmployeeLeave />;
      case 'payroll':
        return <EmployeePayroll />;
      case 'observation':
        return <EmployeeObservationManagement />;
      case 'competency':
        return <EmployeeCompetencyManagement />;
      case 'settings':
        return <EmployeeSettings />;
      default:
        return <EmployeeDashboard />;
    }
  }

  // 6. RECEPTIONIST ROLE ROUTING
  if (currentRole === 'Receptionist') {
    switch (currentView) {
      case 'dashboard':
      case 'visitor-tablet':
        return <VisitorTablet />;
      case 'settings':
        return <ReceptionistSettings />;
      default:
        return <VisitorTablet />;
    }
  }

  return <AccessDenied />;
};
