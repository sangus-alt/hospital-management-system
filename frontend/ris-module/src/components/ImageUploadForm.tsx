import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ImageUploadForm: React.FC = () => {
  const { examOrderId } = useParams<{ examOrderId: string }>();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [dicomMetadata, setDicomMetadata] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    if (dicomMetadata) {
      formData.append('dicomMetadata', dicomMetadata);
    }

    try {
      await axios.post(`/api/ris/exam-order/${examOrderId}/image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/');
    } catch (error) {
      console.error('Error uploading image:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Image</label>
        <input
          type="file"
          accept=".dcm,.png,.jpg,.jpeg,.gif"
          onChange={handleFileChange}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div>
        <label className="block">Métadonnées DICOM (facultatif)</label>
        <textarea
          value={dicomMetadata}
          onChange={e => setDicomMetadata(e.target.value)}
          className="w-full border p-2 rounded"
          placeholder='{"PatientID": "12345", "StudyDate": "2025-08-03"}'
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Téléverser Image
      </button>
    </form>
  );
};

export default ImageUploadForm;