
import React, { useState, useCallback } from 'react';
import { Screen, PatientData, DkaSeverity, DehydrationLevel } from './types';
import DiagnosisScreen from './components/screens/DiagnosisScreen';
import PatientInfoScreen from './components/screens/PatientInfoScreen';
import DkaSeverityScreen from './components/screens/DkaSeverityScreen';
import DehydrationScreen from './components/screens/DehydrationScreen';
import ManagementPlanScreen from './components/screens/ManagementPlanScreen';

const App: React.FC = () => {
    const initialPatientData: PatientData = {
        sex: null,
        age: { years: 0, months: 0, days: 0 },
        weight: 0,
        dkaSeverity: null,
        dehydrationLevel: null,
    };

    const [screen, setScreen] = useState<Screen>(Screen.Diagnosis);
    const [patientData, setPatientData] = useState<PatientData>(initialPatientData);

    const updatePatientData = useCallback((data: Partial<PatientData>) => {
        setPatientData(prev => ({ ...prev, ...data }));
    }, []);

    const resetApp = useCallback(() => {
        setPatientData(initialPatientData);
        setScreen(Screen.Diagnosis);
    }, [initialPatientData]);

    const renderScreen = () => {
        switch (screen) {
            case Screen.Diagnosis:
                return <DiagnosisScreen onConfirm={() => setScreen(Screen.PatientInfo)} />;
            case Screen.PatientInfo:
                return <PatientInfoScreen patientData={patientData} setPatientData={updatePatientData} onNext={() => setScreen(Screen.DkaSeverity)} />;
            case Screen.DkaSeverity:
                return <DkaSeverityScreen onSelect={(severity) => {
                    updatePatientData({ dkaSeverity: severity });
                    setScreen(Screen.Dehydration);
                }} />;
            case Screen.Dehydration:
                return <DehydrationScreen onSelect={(level) => {
                    updatePatientData({ dehydrationLevel: level });
                    setScreen(Screen.ManagementPlan);
                }} />;
            case Screen.ManagementPlan:
                return <ManagementPlanScreen patientData={patientData} onStartOver={resetApp} />;
            default:
                return <DiagnosisScreen onConfirm={() => setScreen(Screen.PatientInfo)} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center p-4 sm:p-6">
            <header className="w-full max-w-4xl mb-6 text-center">
                <h1 className="text-3xl sm:text-4xl font-bold text-sky-700">DKA Management Assistant</h1>
                <p className="text-slate-600 mt-1">ISPAD 2022 Guideline Support</p>
            </header>
            <main className="w-full max-w-4xl">
                {renderScreen()}
            </main>
        </div>
    );
};

export default App;
