const multer =require('multer');

const Fileupload  = multer({ dest: 'uploads' })

module.exports = Fileupload;
