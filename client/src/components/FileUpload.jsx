import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText } from 'lucide-react';

const FileUpload = ({ onUpload, error }) => {
  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div 
        {...getRootProps()} 
        className={`glass-panel upload-container ${isDragActive ? 'active' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="upload-icon">
          {acceptedFiles.length > 0 ? <FileText size={32} /> : <UploadCloud size={32} />}
        </div>
        
        {isDragActive ? (
          <h3 className="upload-text text-gradient">Drop the resume here...</h3>
        ) : (
          <>
            <h3 className="upload-text">Drag & drop your resume here</h3>
            <p className="upload-subtext">or click to browse files (PDF, DOCX)</p>
          </>
        )}
      </div>

      {error && (
        <div style={{ marginTop: '1rem', color: 'var(--danger)', fontWeight: '500' }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
