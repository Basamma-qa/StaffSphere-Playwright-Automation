import { expect, type Locator, type Page } from '@playwright/test';
import type { EmployeeFormData } from '../test-data/employee.factory';

export class EmployeeFormPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly employeeIdInput: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly mobileInput: Locator;
  readonly genderSelect: Locator;
  readonly dateOfBirthInput: Locator;
  readonly departmentSelect: Locator;
  readonly designationInput: Locator;
  readonly dateOfJoiningInput: Locator;
  readonly salaryInput: Locator;
  readonly employmentTypeSelect: Locator;
  readonly employmentStatusSelect: Locator;
  readonly addressInput: Locator;
  readonly resetButton: Locator;
  readonly cancelButton: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /Add New Employee|Edit Employee/ });
    this.employeeIdInput = page.getByRole('textbox', { name: 'Employee ID', exact: true });
    this.fullNameInput = page.getByRole('textbox', { name: 'Full Name', exact: true });
    this.emailInput = page.getByRole('textbox', { name: 'Email Address', exact: true });
    this.mobileInput = page.getByRole('textbox', { name: 'Mobile Number', exact: true });
    this.genderSelect = page.getByRole('combobox', { name: 'Gender', exact: true });
    this.dateOfBirthInput = page.getByRole('textbox', { name: 'Date of Birth', exact: true });
    this.departmentSelect = page.getByRole('combobox', { name: 'Department', exact: true });
    this.designationInput = page.getByRole('textbox', { name: 'Designation', exact: true });
    this.dateOfJoiningInput = page.getByRole('textbox', { name: 'Date of Joining', exact: true });
    this.salaryInput = page.getByRole('textbox', { name: 'Salary (Annual USD)', exact: true });
    this.employmentTypeSelect = page.getByRole('combobox', {
      name: 'Employment Type',
      exact: true,
    });
    this.employmentStatusSelect = page.getByRole('combobox', {
      name: 'Employment Status',
      exact: true,
    });
    this.addressInput = page.getByRole('textbox', { name: 'Address', exact: true });
    this.resetButton = page.getByRole('button', { name: 'Reset Form' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
    this.submitButton = page.getByRole('button', { name: /^(Save|Update) Employee$/ });
  }

  async gotoCreate(): Promise<void> {
    await this.page.goto('/employees/create');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.employeeIdInput).toBeVisible();
  }

  async fill(data: EmployeeFormData): Promise<void> {
    await this.employeeIdInput.fill(data.employeeId);
    await this.fullNameInput.fill(data.fullName);
    await this.emailInput.fill(data.email);
    await this.mobileInput.fill(data.mobile);
    await this.genderSelect.selectOption({ label: data.gender });
    await this.dateOfBirthInput.fill(data.dateOfBirth);
    await this.departmentSelect.selectOption({ label: data.department });
    await this.designationInput.fill(data.designation);
    await this.dateOfJoiningInput.fill(data.dateOfJoining);
    await this.salaryInput.fill(String(data.annualSalary));
    await this.employmentTypeSelect.selectOption({ label: data.employmentType });
    await this.employmentStatusSelect.selectOption({ label: data.employmentStatus });
    if (data.address !== undefined) {
      await this.addressInput.fill(data.address);
    }
  }

  async reset(): Promise<void> {
    await this.resetButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }
}
