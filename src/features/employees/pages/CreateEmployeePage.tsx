import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateEmployee } from '../hooks/useCreateEmployee';
import { useOrganizationOptions } from '@/features/organization/hooks/useOrganizationOptions';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Loader2, User, Briefcase, Building2 } from 'lucide-react';
import { SectionCard } from '@/components/common/SectionCard';

const formSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  preferredName: z.string().optional(),
  gender: z.string().min(1, 'Gender is required'),
  birthPlace: z.string().optional(),
  birthDate: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phoneNumber: z.string().optional(),
  employeeNumber: z.string().optional(),
  joinDate: z.string().min(1, 'Join date is required'),
  employmentStatus: z.string().min(1, 'Employment status is required'),
  companyId: z.string().min(1, 'Company is required'),
  branchId: z.string().min(1, 'Branch is required'),
  orgUnitId: z.string().min(1, 'Org Unit is required'),
  positionId: z.string().min(1, 'Position is required'),
  jobLevelId: z.string().min(1, 'Job Level is required'),
  gradeId: z.string().min(1, 'Grade is required'),
  superiorEmployeeId: z.string().optional().or(z.literal('')),
  effectiveStartDate: z.string().min(1, 'Effective start date is required'),
});

type FormValues = z.infer<typeof formSchema>;

export const CreateEmployeePage: React.FC = () => {
  const navigate = useNavigate();
  const createEmployee = useCreateEmployee();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      preferredName: '',
      gender: '',
      birthPlace: '',
      birthDate: '',
      email: '',
      phoneNumber: '',
      employeeNumber: '',
      joinDate: '',
      employmentStatus: '',
      companyId: '',
      branchId: '',
      orgUnitId: '',
      positionId: '',
      jobLevelId: '',
      gradeId: '',
      superiorEmployeeId: '',
      effectiveStartDate: '',
    },
  });

  // Watch companyId to refetch organization options when company changes
  const selectedCompanyId = form.watch('companyId');
  const { data: options, isLoading: isLoadingOptions } = useOrganizationOptions(
    selectedCompanyId || undefined
  );

  // Reset dependent assignment fields when company changes
  useEffect(() => {
    if (selectedCompanyId) {
      form.setValue('branchId', '');
      form.setValue('orgUnitId', '');
      form.setValue('positionId', '');
      form.setValue('jobLevelId', '');
      form.setValue('gradeId', '');
      form.setValue('superiorEmployeeId', '');
    }
  }, [selectedCompanyId]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = (values: FormValues) => {
    createEmployee.mutate(values, {
      onSuccess: (data) => {
        // Redirect to detail page
        navigate(`/app/employees/${data.id}`);
      },
    });
  };

  return (
    <div className="space-y-6 w-full pb-10">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="icon" className="rounded-full shadow-sm hover:bg-slate-100" onClick={() => navigate('/app/employees')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <PageHeader title="Add New Employee" description="Create a new employee profile and initial assignment." />
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
          <SectionCard title="Personal Information" icon={<User className="h-5 w-5" />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name <span className="text-red-500">*</span></FormLabel>
                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="preferredName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Name</FormLabel>
                    <FormControl><Input placeholder="John" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender <span className="text-red-500">*</span></FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="MALE">Male</SelectItem>
                        <SelectItem value="FEMALE">Female</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="birthPlace"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Birth Place</FormLabel>
                      <FormControl><Input placeholder="City" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Birth Date</FormLabel>
                      <FormControl><Input type="date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input type="email" placeholder="john.doe@example.com" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl><Input placeholder="+62..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </SectionCard>

          <SectionCard title="Employment Information" icon={<Briefcase className="h-5 w-5" />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <FormField
                control={form.control}
                name="employeeNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Employee Number (Optional)</FormLabel>
                    <FormControl><Input placeholder="Leave blank to auto-generate" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="joinDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Join Date <span className="text-red-500">*</span></FormLabel>
                    <FormControl><Input type="date" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="employmentStatus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Employment Status <span className="text-red-500">*</span></FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="PERMANENT">Permanent</SelectItem>
                        <SelectItem value="CONTRACT">Contract</SelectItem>
                        <SelectItem value="PROBATION">Probation</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </SectionCard>

          <SectionCard title="Initial Assignment" icon={<Building2 className="h-5 w-5" />}>
            <div className="mt-2">
            {isLoadingOptions ? (
              <div className="flex items-center text-slate-500">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading organization data...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="companyId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select company" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.companies.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="branchId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Branch <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.branches.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="orgUnitId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organization Unit <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select org unit" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.orgUnits.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="positionId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Position <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select position" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.positions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="jobLevelId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Level <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select job level" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.jobLevels.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gradeId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Grade <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select grade" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.grades.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="superiorEmployeeId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Superior Employee</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select superior (optional)" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {options?.superiors.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="effectiveStartDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Effective Start Date <span className="text-red-500">*</span></FormLabel>
                      <FormControl><Input type="date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
            </div>
          </SectionCard>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={() => navigate('/app/employees')} disabled={createEmployee.isPending}>
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-soft" disabled={createEmployee.isPending || isLoadingOptions}>
              {createEmployee.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Employee
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
