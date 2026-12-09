const fs = require("fs");
const path = require("path");

const { generateAIResponse } = require("../services/ai.service");
const { transcribeAudio } = require("../services/stt.service");
const { generateSpeech } = require("../services/tts.service");

const State = require("../models/state.model");
const Child = require("../models/child.model");


// =====================================================
// TEXT CHAT
// =====================================================

const chatWithAI = async (req, res) => {
  try {
    const { message, stateCode, childId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

    let culturalContext = null;
    let childContext = null;


    // =====================================================
    // CHILD CONTEXT
    // =====================================================

    if (childId) {
      const child = await Child.findOne({
        _id: childId,
        parent: req.user.userId
      });

      if (!child) {
        return res.status(404).json({
          success: false,
          message: "Child not found"
        });
      }

      childContext = {
        name: child.name,
        age: child.age,
        level: child.level,
        xp: child.xp
      };
    }


    // =====================================================
    // CULTURAL CONTEXT
    // =====================================================

    if (stateCode) {
      const state = await State.findOne({
        code: stateCode.toUpperCase(),
        isActive: true
      });

      if (!state) {
        return res.status(404).json({
          success: false,
          message: "Cultural state not found"
        });
      }

      culturalContext = {
        stateName: state.name,
        capital: state.capital,
        languages: state.languages,
        greetings: state.greetings,
        festivals: state.festivals,
        cuisine: state.cuisine,
        artsAndDance: state.artsAndDance,
        heritage: state.heritage,
        description: state.description
      };
    }


    // =====================================================
    // AI
    // =====================================================

    const reply = await generateAIResponse(
      message,
      culturalContext,
      childContext
    );


    // =====================================================
    // RESPONSE
    // =====================================================

    return res.status(200).json({
      success: true,

      reply,

      child: childContext
        ? {
            name: childContext.name,
            age: childContext.age
          }
        : null,

      context: culturalContext
        ? {
            type: "state",
            state: culturalContext.stateName
          }
        : null
    });

  } catch (error) {

    console.error("AI controller error:", error);
    console.error("AI controller error message:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to process AI request",
      error: error.message
    });
  }
};



// =====================================================
// VOICE CHAT
//
// Audio
//   ↓
// STT
//   ↓
// Transcript
//   ↓
// AI
//   ↓
// TTS
//   ↓
// MP3
// =====================================================

const voiceChat = async (req, res) => {

  let audioPath = null;
  let outputPath = null;

  try {

    // =====================================================
    // CHECK AUDIO
    // =====================================================

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Audio file is required"
      });
    }

    audioPath = req.file.path;

    console.log("==========================================");
    console.log("KYROS VOICE CHAT");
    console.log("Input audio:", audioPath);
    console.log("File size:", req.file.size);
    console.log("MIME type:", req.file.mimetype);
    console.log("==========================================");


    const { stateCode, childId } = req.body;


    // =====================================================
    // CHILD CONTEXT
    // =====================================================

    let childContext = null;

    if (childId) {

      const child = await Child.findOne({
        _id: childId,
        parent: req.user.userId
      });

      if (!child) {
        return res.status(404).json({
          success: false,
          message: "Child not found"
        });
      }

      childContext = {
        name: child.name,
        age: child.age,
        level: child.level,
        xp: child.xp
      };
    }


    // =====================================================
    // CULTURAL CONTEXT
    // =====================================================

    let culturalContext = null;

    if (stateCode) {

      const state = await State.findOne({
        code: stateCode.toUpperCase(),
        isActive: true
      });

      if (!state) {
        return res.status(404).json({
          success: false,
          message: "Cultural state not found"
        });
      }

      culturalContext = {
        stateName: state.name,
        capital: state.capital,
        languages: state.languages,
        greetings: state.greetings,
        festivals: state.festivals,
        cuisine: state.cuisine,
        artsAndDance: state.artsAndDance,
        heritage: state.heritage,
        description: state.description
      };
    }


    // =====================================================
    // STEP 1 — SPEECH TO TEXT
    // =====================================================

    console.log("STEP 1: Starting speech transcription...");

    const transcript = await transcribeAudio(audioPath);

    console.log("TRANSCRIPT:", transcript);


    if (!transcript || !transcript.trim()) {

      return res.status(400).json({
        success: false,
        message: "Could not understand the audio"
      });
    }


    // =====================================================
    // STEP 2 — AI
    // =====================================================

    console.log("STEP 2: Sending transcript to AI...");

    const reply = await generateAIResponse(
      transcript,
      culturalContext,
      childContext
    );

    console.log("AI REPLY:", reply);


    // =====================================================
    // STEP 3 — TEXT TO SPEECH
    // =====================================================

    console.log("STEP 3: Generating ElevenLabs speech...");


    const outputFileName =
      `kyros-response-${Date.now()}-${Math.round(Math.random() * 1e9)}.mp3`;


    const outputDirectory = path.join(
      process.cwd(),
      "uploads",
      "audio"
    );


    if (!fs.existsSync(outputDirectory)) {
      fs.mkdirSync(outputDirectory, {
        recursive: true
      });
    }


    outputPath = path.join(
      outputDirectory,
      outputFileName
    );


    await generateSpeech(
      reply,
      outputPath
    );


    console.log("TTS AUDIO CREATED:", outputPath);


    // =====================================================
    // STEP 4 — RESPONSE
    // =====================================================

    return res.status(200).json({

      success: true,

      transcript,

      reply,

      audio: {
        fileName: outputFileName,
        path: `/uploads/audio/${outputFileName}`
      },

      child: childContext
        ? {
            name: childContext.name,
            age: childContext.age
          }
        : null,

      context: culturalContext
        ? {
            type: "state",
            state: culturalContext.stateName
          }
        : null
    });


  } catch (error) {

    console.error("");
    console.error("==========================================");
    console.error("VOICE CHAT ACTUAL ERROR");
    console.error("==========================================");
    console.error("MESSAGE:", error.message);
    console.error("STACK:", error.stack);
    console.error("==========================================");
    console.error("");


    return res.status(500).json({

      success: false,

      message: "Voice chat failed",

      error: error.message
    });


  } finally {

    // =====================================================
    // DELETE INPUT AUDIO
    // =====================================================

    if (
      audioPath &&
      fs.existsSync(audioPath)
    ) {

      try {

        fs.unlinkSync(audioPath);

        console.log(
          "Temporary input audio deleted."
        );

      } catch (deleteError) {

        console.error(
          "Could not delete temporary audio:",
          deleteError.message
        );
      }
    }

    // IMPORTANT:
    // outputPath is NOT deleted.
    // Client needs the generated MP3.
  }
};



module.exports = {
  chatWithAI,
  voiceChat
};