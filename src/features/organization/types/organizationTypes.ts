export interface Branch {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
}

export interface OrgUnit {
  id: string;
  code: string;
  name: string;
  parentOrgUnitId: string | null;
  parentOrgUnitName: string | null;
  orgUnitLevel: number;
  isActive: boolean;
}

export interface Position {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
}

export interface JobLevel {
  id: string;
  code: string;
  name: string;
  levelOrdinal: number;
  isActive: boolean;
}

export interface Grade {
  id: string;
  code: string;
  name: string;
  gradeLevel: number;
  isActive: boolean;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface EmployeeFormOptions {
  companies: SelectOption[];
  branches: SelectOption[];
  orgUnits: SelectOption[];
  positions: SelectOption[];
  jobLevels: SelectOption[];
  grades: SelectOption[];
  superiors: SelectOption[];
}
