import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { useEmployeeDetail } from '../hooks/useEmployeeDetail';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Edit, Building2, User, Briefcase, Mail, Phone, Calendar, MapPin } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { SectionCard } from '@/components/common/SectionCard';
import { InfoChip } from '@/components/common/InfoChip';

export const EmployeeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: employee, isLoading, isError } = useEmployeeDetail(id || '');

  if (isLoading) return <LoadingState message="Loading employee details..." />;
  if (isError || !employee) return <ErrorState title="Failed to load employee" message="Could not find employee details." />;

  return (
    <div className="space-y-6 w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" className="rounded-full shadow-sm hover:bg-slate-100" onClick={() => navigate('/app/employees')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <PageHeader
              title={employee.fullName}
              description={`Employee No: ${employee.employeeNumber || 'N/A'}`}
            />
          </div>
          <StatusBadge status={employee.status} className="ml-2" />
        </div>
        <PermissionGuard permissions={['people.employee.update']}>
          <Button 
            onClick={() => navigate(`/app/employees/${id}/edit`)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-soft"
          >
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        </PermissionGuard>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-6 bg-transparent border-b border-slate-200 rounded-none w-full justify-start space-x-6 h-auto p-0">
          <TabsTrigger value="profile" className="data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-2 py-3">Profile</TabsTrigger>
          <TabsTrigger value="employment" className="data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-2 py-3">Employment</TabsTrigger>
          <TabsTrigger value="assignment" className="data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-2 py-3">Assignment</TabsTrigger>
          <TabsTrigger value="family" disabled className="px-2 py-3">Family</TabsTrigger>
          <TabsTrigger value="education" disabled className="px-2 py-3">Education</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-6 outline-none focus:ring-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <SectionCard title="Personal Information" icon={<User className="h-5 w-5" />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InfoChip label="Full Name" value={employee.fullName} />
                  <InfoChip label="Preferred Name" value={employee.preferredName} />
                  <InfoChip label="Gender" value={employee.gender} />
                  <InfoChip label="Birth Date" value={employee.birthDate} icon={<Calendar className="h-4 w-4" />} />
                  <InfoChip label="Birth Place" value={employee.birthPlace} icon={<MapPin className="h-4 w-4" />} />
                </div>
              </SectionCard>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <SectionCard title="Contact Information" icon={<Mail className="h-5 w-5" />}>
                <div className="space-y-4">
                  <InfoChip label="Email Address" value={employee.email} icon={<Mail className="h-4 w-4" />} />
                  <InfoChip label="Phone Number" value={employee.phoneNumber} icon={<Phone className="h-4 w-4" />} />
                </div>
              </SectionCard>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="employment" className="outline-none focus:ring-0">
          <SectionCard title="Employment Details" icon={<Briefcase className="h-5 w-5" />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
              <InfoChip label="Join Date" value={employee.joinDate} icon={<Calendar className="h-4 w-4" />} />
              <InfoChip label="Employment Status" value={employee.employmentStatus} />
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="assignment" className="outline-none focus:ring-0">
          <SectionCard title="Current Assignment" icon={<Building2 className="h-5 w-5" />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              <div className="space-y-4">
                <InfoChip label="Company" value={employee.companyName} />
                <InfoChip label="Branch" value={employee.branchName} />
                <InfoChip label="Organization Unit" value={employee.orgUnitName} />
              </div>
              <div className="space-y-4">
                <InfoChip label="Position" value={employee.positionName} />
                <InfoChip label="Job Level" value={employee.jobLevelName} />
                <InfoChip label="Grade" value={employee.gradeName} />
                <InfoChip label="Direct Superior" value={employee.superiorEmployeeName} icon={<User className="h-4 w-4" />} />
              </div>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
};
