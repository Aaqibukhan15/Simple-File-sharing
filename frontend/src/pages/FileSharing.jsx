// import React, { useEffect, useRef, useState } from 'react'
// import Api from '../services/Api';

// const FileSharing = () => {
//   const [file, setfile] = useState('');
//   const [result, setresult] = useState([])
//   const fileInputRef = useRef();


//   useEffect(() => {
//     const getFile = async () => {
//       if (file) {
//         const data = new FormData();
//         data.append('name', file.name);
//         data.append('file', file);

//         let res = await Api(data);
//         setresult(res.path);

//       }
//     }
//     getFile();
//   }, [file])



//   const onUploadclik = () => {
//     fileInputRef.current.click();
//   }

//   console.log(file);

//   return (
//     <div>
//       <h1>SImple File</h1>
//       <p>Upload and share the download</p>

//       <button onClick={() => onUploadclik()}>Upload</button>
//       <input type="file"
//         ref={fileInputRef}
//         style={{ display: 'none' }}
//         onChange={(e) => setfile(e.target.files[0])}
//       />
//       <a href={result}>{result}</a>
//     </div>
//   )
// }

// export default FileSharing














import React, { useEffect, useRef, useState } from 'react';
import Api from '../services/Api';
import styles from './File.module.css'

const FileSharing = () => {
  const [file, setfile] = useState('');
  const [filesList, setFilesList] = useState([]); // ✅ All uploaded files
  const fileInputRef = useRef();

  // Fetch all files from backend
  const fetchFiles = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3000/files', {
        headers: {
          Authorization: token
        }
      });
      const data = await res.json();
      setFilesList(data);
    } catch (error) {
      console.error("Error fetching files:", error);
    }
  };

  useEffect(() => {
    fetchFiles(); // ✅ Fetch files on mount
  }, []);

  useEffect(() => {
    const getFile = async () => {
      if (file) {
        const data = new FormData();
        data.append('name', file.name);
        data.append('file', file);

        let res = await Api(data);
        // After upload, refresh the files list
        fetchFiles();
      }
    };
    getFile();
  }, [file]);

  const onUploadClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className={styles.main}>
      {/* 🔹 Background Video Overlay */}
      <video
        className={styles.backgroundVideo}
        autoPlay loop muted plays-inline
      >
        <source src="./src/assets/search.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Content Overlay */}
      <div className={styles.content}>
        <h1>Simple File Sharing</h1>
        <h3>Upload and share the download link</h3>
        <button onClick={onUploadClick}>Upload</button>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={(e) => setfile(e.target.files[0])}
        />

        {filesList.length === 0 && <p>No files uploaded yet.</p>}
        <ul>
          {filesList.map(f => (
            <li key={f.id}>
              <a href={f.path} target="_blank" rel="noopener noreferrer">Click to download ({f.name})</a>
              &nbsp;({f.downloadCount} downloads)
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

};

export default FileSharing;
