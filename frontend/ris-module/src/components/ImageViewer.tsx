import React, { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import * as cornerstone from 'cornerstone-core';
import * as cornerstoneWADOImageLoader from 'cornerstone-wado-image-loader';
import dicomParser from 'dicom-parser';
import axios from 'axios';

cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

const ImageViewer: React.FC = () => {
  const { examOrderId } = useParams<{ examOrderId: string }>();
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = canvasRef.current;
    if (!element) return;

    cornerstone.enable(element);

    axios.get(`/api/ris/exam-orders/${examOrderId}/images`)
      .then(response => {
        const images = response.data;
        if (images.length > 0) {
          const imageId = `http://localhost:8080${images[0].filePath}`; // Adjust for actual storage
          cornerstone.loadAndCacheImage(imageId).then(image => {
            cornerstone.displayImage(element, image);
          });
        }
      })
      .catch(error => console.error('Error fetching images:', error));

    return () => {
      cornerstone.disable(element);
    };
  }, [examOrderId]);

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Visualiseur d'Images</h3>
      <div ref={canvasRef} className="w-full h-[500px] border"></div>
    </div>
  );
};

export default ImageViewer;