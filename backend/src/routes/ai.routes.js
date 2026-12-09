const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  chatWithAI,
  voiceChat
} = require("../controllers/ai.controller");

const protect = require("../middleware/auth.middleware");

const router = express.Router();


// =====================================================
// AUDIO DIRECTORY
// =====================================================

const audioDirectory = path.join(
  process.cwd(),
  "uploads",
  "audio"
);


if (!fs.existsSync(audioDirectory)) {

  fs.mkdirSync(audioDirectory, {
    recursive: true
  });
}


// =====================================================
// MULTER STORAGE
// =====================================================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(
      null,
      audioDirectory
    );
  },


  filename: (req, file, cb) => {

    const extension =
      path.extname(
        file.originalname
      ) || ".webm";


    const filename =
      `${Date.now()}-${Math.round(
        Math.random() * 1e9
      )}${extension}`;


    cb(
      null,
      filename
    );
  }
});


// =====================================================
// MULTER
// =====================================================

const upload = multer({

  storage,

  limits: {
    fileSize:
      25 * 1024 * 1024
  }
});


// =====================================================
// TEXT CHAT
// =====================================================

router.post(
  "/chat",
  protect,
  chatWithAI
);


// =====================================================
// VOICE CHAT
//
// Frontend:
// FormData → audio
//
// Backend:
// audio → Whisper → AI → ElevenLabs
// =====================================================

router.post(
  "/voice-chat",
  protect,
  upload.single("audio"),
  voiceChat
);


module.exports = router;