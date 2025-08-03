import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ImagingTypeList from './components/ImagingTypeList';
import ExamOrderForm from './components/ExamOrderForm';
import ExamOrderList from './components/ExamOrderList';
import ImageUploadForm from './components/ImageUploadForm';
import ResultForm from './components/ResultForm';
import ImageViewer from './components/ImageViewer';

const RisApp: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Gestion du RIS</h2>
      <Routes>
        <Route path="/" element={<ExamOrderList />} />
        <Route path="/imaging-types" element={<ImagingTypeList />} />
        <Route path="/exam-order/add" element={<ExamOrderForm />} />
        <Route path="/exam-order/:examOrderId/images/upload" element={<ImageUploadForm />} />
        <Route path="/exam-order/:examOrderId/result" element={<ResultForm />} />
        <Route path="/exam-order/:examOrderId/images/view" element={<ImageViewer />} />
      </Routes>
    </div>
  );
};

export default RisApp;