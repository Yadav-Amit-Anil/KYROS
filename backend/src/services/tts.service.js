const fs = require("fs");
const path = require("path");

const generateSpeech = async (text, outputPath) => {
  try {
    if (!text || !text.trim()) {
      throw new Error("TTS text is empty");
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;

    const voiceId =
      process.env.ELEVENLABS_VOICE_ID ||
      "JBFqnCBsd6RMkjVDRZzb";

    if (!apiKey) {
      throw new Error(
        "ELEVENLABS_API_KEY is missing from backend .env"
      );
    }

    const outputDirectory =
      path.dirname(outputPath);

    if (!fs.existsSync(outputDirectory)) {
      fs.mkdirSync(outputDirectory, {
        recursive: true
      });
    }

    const url =
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}` +
      `?output_format=mp3_44100_128`;

    const response = await fetch(url, {
      method: "POST",

      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },

      body: JSON.stringify({
        text: text.trim(),

        model_id:
          "eleven_flash_v2_5",

        voice_settings: {
          stability: 0.45,
          similarity_boost: 0.8,
          style: 0.35,
          use_speaker_boost: true
        }
      })
    });


    if (!response.ok) {

      let errorMessage = "";

      try {

        const errorData =
          await response.json();

        errorMessage =
          errorData?.detail?.message ||
          errorData?.detail ||
          JSON.stringify(errorData);

      } catch {

        errorMessage =
          await response.text();
      }


      throw new Error(
        `ElevenLabs API error ${response.status}: ${errorMessage}`
      );
    }


    const audioBuffer =
      Buffer.from(
        await response.arrayBuffer()
      );


    if (
      !audioBuffer ||
      audioBuffer.length === 0
    ) {
      throw new Error(
        "ElevenLabs returned empty audio"
      );
    }


    fs.writeFileSync(
      outputPath,
      audioBuffer
    );


    console.log(
      "ElevenLabs audio saved:",
      outputPath
    );


    return outputPath;

  } catch (error) {

    console.error(
      "ELEVENLABS TTS ERROR:",
      error.message
    );

    throw new Error(
      `Speech generation failed: ${error.message}`
    );
  }
};


module.exports = {
  generateSpeech
};