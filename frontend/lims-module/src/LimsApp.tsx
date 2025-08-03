import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DepartmentList from './components/DepartmentList';
import TestList from './components/TestList';
import TestForm from './components/TestForm';
import ReferenceRangeForm from './components/ReferenceRangeForm';
import ExamOrderForm from './components/ExamOrderForm';
import TestResultForm from './components/TestResultForm';
import ExamOrderList from './components/ExamOrderList';

const LimsApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion du LIMS</h2>
      <Routes>
        <Route path="/" element={<ExamOrderList />} />
        <Route path="/departments" element={<DepartmentList />} />
        <Route path="/tests" element={<TestList />} />
        <Route path="/test/add" element={<TestForm />} />
        <Route path="/test/edit/:id" element={<TestForm />} />
        <Route path="/reference-range/add" element={<ReferenceRangeForm />} />
        <Route path="/exam-order/add" element={<ExamOrderForm />} />
        <Route path="/test-result/add" element={<TestResultForm />} />
      </Routes>
    </div>
  );
};

export default LimsApp;