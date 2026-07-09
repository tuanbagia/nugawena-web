import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Link } from 'react-router-dom';
import { Network, Briefcase, BarChart, GraduationCap, MapPin } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';

const cards = [
  {
    title: 'Branches',
    description: 'Manage physical office locations and branches.',
    icon: MapPin,
    href: '/app/organization/branches',
    permission: 'organization.branch.view',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Organization Units',
    description: 'Manage departments, divisions, and team structures.',
    icon: Network,
    href: '/app/organization/org-units',
    permission: 'organization.org_unit.view',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Positions',
    description: 'Manage job titles and roles within the organization.',
    icon: Briefcase,
    href: '/app/organization/positions',
    permission: 'organization.position.view',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Job Levels',
    description: 'Manage organizational hierarchy levels.',
    icon: BarChart,
    href: '/app/organization/job-levels',
    permission: 'organization.job_level.view',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Grades',
    description: 'Manage salary grades and compensation bands.',
    icon: GraduationCap,
    href: '/app/organization/grades',
    permission: 'organization.grade.view',
    color: 'bg-rose-50 text-rose-600',
  },
];

export const OrganizationPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader title="Organization Management" description="Configure company structure, locations, and roles." />
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <PermissionGuard key={card.title} permissions={[card.permission]} fallback={null}>
            <Link to={card.href} className="group block h-full">
              <div className="flex flex-col h-full rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-slate-300">
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${card.color}`}>
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {card.description}
                </p>
              </div>
            </Link>
          </PermissionGuard>
        ))}
      </div>
    </div>
  );
};

