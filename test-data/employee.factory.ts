import { randomUUID } from 'node:crypto';

export type EmployeeGender = 'Male' | 'Female' | 'Other' | 'Prefer not to say';
export type EmployeeDepartment =
  | 'QA'
  | 'Development'
  | 'HR'
  | 'Finance'
  | 'Marketing'
  | 'Sales'
  | 'Administration'
  | 'IT Support';
export type EmploymentType = 'Permanent' | 'Contract' | 'Intern';
export type EmploymentStatus = 'Active' | 'Inactive';

export interface EmployeeFormData {
  employeeId: string;
  fullName: string;
  email: string;
  mobile: string;
  gender: EmployeeGender;
  dateOfBirth: string;
  department: EmployeeDepartment;
  designation: string;
  dateOfJoining: string;
  annualSalary: number;
  employmentType: EmploymentType;
  employmentStatus: EmploymentStatus;
  address?: string;
}

export function createEmployeeData(
  overrides: Partial<EmployeeFormData> = {},
): EmployeeFormData {
  const uniqueId = randomUUID();
  const numericSuffix = uniqueId.replace(/\D/g, '').slice(0, 9).padStart(9, '0');

  return {
    employeeId: `EMP-${numericSuffix}`,
    fullName: `Playwright Employee ${uniqueId.slice(0, 8).replace(/\d/g, 'Q')}`,
    email: `playwright.${uniqueId}@example.invalid`,
    mobile: `9${numericSuffix}`,
    gender: 'Other',
    dateOfBirth: '1990-01-15',
    department: 'QA',
    designation: 'Automation Test Engineer',
    dateOfJoining: '2024-01-15',
    annualSalary: 75000,
    employmentType: 'Permanent',
    employmentStatus: 'Active',
    ...overrides,
  };
}
