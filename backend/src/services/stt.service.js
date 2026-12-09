const fs = require("fs");
const Groq = require("groq-sdk");


// =====================================================
// GROQ CLIENT
// =====================================================

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});


// =====================================================
// SPEECH TO TEXT
// =====================================================

const transcribeAudio = async (
  audioFilePath,
  language = null
) => {

  try {

    // =====================================================
    // VALIDATE FILE
    // =====================================================

    if (!audioFilePath) {
      throw new Error(
        "Audio file path is missing"
      );
    }


    if (!fs.existsSync(audioFilePath)) {
      throw new Error(
        `Audio file does not exist: ${audioFilePath}`
      );
    }


    const stats = fs.statSync(
      audioFilePath
    );


    if (stats.size === 0) {
      throw new Error(
        "Audio file is empty"
      );
    }


    console.log("");
    console.log("==========================================");
    console.log("GROQ STT");
    console.log("Audio file:", audioFilePath);
    console.log("Audio size:", stats.size, "bytes");
    console.log("==========================================");


    // =====================================================
    // GROQ WHISPER
    // =====================================================

    const transcription =
      await groq.audio.transcriptions.create({

        file: fs.createReadStream(
          audioFilePath
        ),

        model:
          "whisper-large-v3-turbo",

        ...(language
          ? { language }
          : {}),

        response_format:
          "json",

        temperature: 0
      });


    // =====================================================
    // CHECK RESULT
    // =====================================================

    console.log(
      "Groq transcription response:",
      transcription
    );


    const text =
      transcription?.text || "";


    if (!text.trim()) {

      throw new Error(
        "Groq returned an empty transcription"
      );
    }


    console.log(
      "FINAL TRANSCRIPT:",
      text
    );


    return text.trim();


  } catch (error) {

    console.error("");
    console.error("==========================================");
    console.error("GROQ STT ACTUAL ERROR");
    console.error("==========================================");
    console.error(
      "Message:",
      error.message
    );

    if (error.status) {
      console.error(
        "Status:",
        error.status
      );
    }

    if (error.response) {
      console.error(
        "Response:",
        error.response
      );
    }

    if (error.error) {
      console.error(
        "Error object:",
        error.error
      );
    }

    console.error(
      "Stack:",
      error.stack
    );

    console.error("==========================================");
    console.error("");


    throw new Error(
      `Speech transcription failed: ${error.message}`
    );
  }
};



module.exports = {
  transcribeAudio
};