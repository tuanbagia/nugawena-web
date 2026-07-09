import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEmployeeDetail } from '../hooks/useEmployeeDetail';
import { useUpdateEmployeeProfile, useUpdateEmployeeEmployment } from '../hooks/useUpdateEmployee';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Loader2, User, Briefcase } from 'lucide-react';
import { SectionCard } from '@/components/common/SectionCard';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';

const profileSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  preferredName: z.string().optional(),
  gender: z.string().min(1, 'Gender is required'),
  birthPlace: z.string().optional(),
  birthDate: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phoneNumber: z.string().optional(),
});

const employmentSchema = z.object({
  joinDate: z.string().min(1, 'Join date is required'),
  employmentStatus: z.string().min(1, 'Employment status is required'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type EmploymentFormValues = z.infer<typeof employmentSchema>;

export const EditEmployeePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: employee, isLoading, isError } = useEmployeeDetail(id || '');
  const updateProfile = useUpdateEmployeeProfile();
  const updateEmployment = useUpdateEmployeeEmployment();

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      preferredName: '',
      gender: '',
      birthPlace: '',
      birthDate: '',
      email: '',
      phoneNumber: '',
    },
  });

  const employmentForm = useForm<EmploymentFormValues>({
    resolver: zodResolver(employmentSchema),
    defaultValues: {
      joinDate: '',
      employmentStatus: '',
    },
  });

  useEffect(() => {
    if (employee) {
      profileForm.reset({
        fullName: employee.fullName || '',
        preferredName: employee.preferredName || '',
        gender: employee.gender || '',
        birthPlace: employee.birthPlace || '',
        birthDate: employee.birthDate || '',
        email: employee.email || '',
        phoneNumber: employee.phoneNumber || '',
      });
      employmentForm.reset({
        joinDate: employee.joinDate || '',
        employmentStatus: employee.employmentStatus || '',
      });
    }
  }, [employee, profileForm, employmentForm]);

  const onProfileSubmit = (values: ProfileFormValues) => {
    if (!id) return;
    updateProfile.mutate({
      id,
      data: {
        fullName: values.fullName,
        preferredName: values.preferredName,
        gender: values.gender,
        birthPlace: values.birthPlace,
        birthDate: values.birthDate,
        personalEmail: values.email,
        personalPhone: values.phoneNumber,
      }
    });
  };

  const onEmploymentSubmit = (values: EmploymentFormValues) => {
    if (!id) return;
    updateEmployment.mutate({
      id,
      data: {
        joinDate: values.joinDate,
        employmentStatus: values.employmentStatus,
      }
    });
  };

  if (isLoading) return <LoadingState message="Loading employee details..." />;
  if (isError || !employee) return <ErrorState title="Failed to load employee" message="Could not find employee details." />;

  return (
    <div className="space-y-6 w-full pb-10">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="icon" className="rounded-full shadow-sm hover:bg-slate-100" onClick={() => navigate(`/app/employees/${id}`)}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <PageHeader title="Edit Employee Profile" description={`Updating records for ${employee.fullName}`} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Profile Section */}
        <SectionCard title="Personal Information" icon={<User className="h-5 w-5" />}>
          <Form {...profileForm}>
            <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={profileForm.control}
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
                  control={profileForm.control}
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
                  control={profileForm.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                <FormField
                  control={profileForm.control}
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
                  control={profileForm.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl><Input placeholder="+62..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4 col-span-1 md:col-span-2">
                  <FormField
                    control={profileForm.control}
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
                    control={profileForm.control}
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
              </div>
              <div className="flex justify-end">
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white" disabled={updateProfile.isPending}>
                  {updateProfile.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Profile
                </Button>
              </div>
            </form>
          </Form>
        </SectionCard>

        {/* Employment Section */}
        <SectionCard title="Employment Details" icon={<Briefcase className="h-5 w-5" />}>
          <Form {...employmentForm}>
            <form onSubmit={employmentForm.handleSubmit(onEmploymentSubmit)} className="space-y-6 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={employmentForm.control}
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
                  control={employmentForm.control}
                  name="employmentStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Employment Status <span className="text-red-500">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
              <div className="flex justify-end mt-4">
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white" disabled={updateEmployment.isPending}>
                  {updateEmployment.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Employment
                </Button>
              </div>
            </form>
          </Form>
        </SectionCard>
      </div>
    </div>
  );
};
