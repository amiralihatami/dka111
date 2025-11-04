
export enum Screen {
    Diagnosis = 'DIAGNOSIS',
    PatientInfo = 'PATIENT_INFO',
    DkaSeverity = 'DKA_SEVERITY',
    Dehydration = 'DEHYDRATION',
    ManagementPlan = 'MANAGEMENT_PLAN'
}

export type DkaSeverity = 'Mild' | 'Moderate' | 'Severe';
export type DehydrationLevel = 5 | 7 | 10;
export type Sex = 'Male' | 'Female';

export interface PatientData {
    sex: Sex | null;
    age: {
        years: number;
        months: number;
        days: number;
    };
    weight: number;
    dkaSeverity: DkaSeverity | null;
    dehydrationLevel: DehydrationLevel | null;
}
