const express = require('express');
const { uploadImage, downloadImage } = require('../Controllers/FileSharingController');
const Fileupload = require('../Middlewares/FileUpload');
const ensureAuthentication = require('../Middlewares/Auth');

const router = express.Router();

// ✅ Apply authentication middleware here
router.post('/upload', ensureAuthentication, Fileupload.single('file'), uploadImage);
router.get('/file/:fileId', downloadImage);
router.get('/files', ensureAuthentication, async (req, res) => {
  try {
    const files = await require('../Models/file')
      .find({ user: req.user._id }) // show only user's files
      .sort({ createdAt: -1 }); // newest first

    const filesList = files.map(f => ({
      id: f._id,
      name: f.name,
      path: `http://localhost:3000/file/${f._id}`,
      downloadCount: f.downloadContent
    }));

    res.status(200).json(filesList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;






















// // routes/FileSharingRoutes.js
// const express = require('express');
// const { uploadImage, downloadImage } = require('../Controllers/FileSharingController');
// const Fileupload = require('../Middlewares/FileUpload');
// const ensureAuthentication = require('../Middlewares/Auth');

// const router = express.Router();

// // Upload file
// router.post('/upload', ensureAuthentication, Fileupload.single('file'), uploadImage);

// // Download file
// router.get('/file/:fileId', downloadImage);

// // ✅ New route: fetch all uploaded files
// router.get('/files', ensureAuthentication, async (req, res) => {
//   try {
//     const files = await require('../Models/file').find().sort({ createdAt: -1 }); // newest first
//     // Return only necessary info
//     const filesList = files.map(f => ({
//       id: f._id,
//       name: f.name,
//       path: `http://localhost:3000/file/${f._id}`,
//       downloadCount: f.downloadContent
//     }));
//     res.status(200).json(filesList);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: error.message });
//   }
// });

// module.exports = router;
