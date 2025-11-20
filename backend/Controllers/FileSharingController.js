// const File = require("../Models/file");

// const uploadImage = async (req, res) => {
//     if (!req.user) { // ensureAuthentication should attach user info
//         return res.status(401).json({ message: "Unauthorized" });
//     }

//     const fileObj = {
//         path: req.file.path,
//         name: req.file.originalname,
//         user: req.user._id  // save uploader's id
//     }

//     try {
//         const file = await File.create(fileObj);
//         res.status(200).json({
//             path: `http://localhost:3000/file/${file._id}`
//         });
//     } catch (error) {
//         console.error(error.message);
//         res.status(500).json({ error: error.message });
//     }
// }


// const downloadImage = async (req, res) => {
//   try {
//     const file = await File.findById(req.params.fileId); // ✅ FIXED

//     if (!file) {
//       return res.status(404).json({ error: "File not found" });
//     }

//     file.downloadContent++;
//     await file.save();

//     res.download(file.path, file.name);
//   } catch (error) {
//     console.error(error.message);
//     return res.status(500).json({ error: error.message });
//   }
// };

// module.exports = { uploadImage ,downloadImage};



const File = require("../Models/file");
const path = require('path');
const fs = require('fs');

const uploadImage = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const fileObj = {
        path: req.file.path,
        name: req.file.originalname,
        user: req.user._id
    }

    try {
        const file = await File.create(fileObj);

        // ✅ 5 minute baad file delete karne ka timer
        setTimeout(async () => {
            try {
                // 1. Database se delete karo
                await File.findByIdAndDelete(file._id);

                // 2. Folder se file delete karo
                fs.unlink(file.path, (err) => {
                    if (err) console.error("File delete error:", err);
                    else console.log("File deleted after 5 min:", file.name);
                });
            } catch (err) {
                console.error("Auto delete error:", err);
            }
        }, 1 * 60 * 1000); // 5 minutes = 300000ms

        res.status(200).json({
            path: `http://localhost:3000/file/${file._id}`
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: error.message });
    }
}

const downloadImage = async (req, res) => {
  try {
    const file = await File.findById(req.params.fileId); // ✅ FIXED

    if (!file) {
      return res.status(404).json({ error: "File not found" });
    }

    file.downloadContent++;
    await file.save();

    res.download(file.path, file.name);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { uploadImage ,downloadImage};
