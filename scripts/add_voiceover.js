const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const axios = require('axios');
require('dotenv').config();

ffmpeg.setFfmpegPath(ffmpegPath);

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel
const VIDEO_PATH = path.join(__dirname, '../cypress/videos/hospital.feature.mp4');
const OUTPUT_PATH = path.join(__dirname, '../cypress/videos/hospital_with_voiceover.mp4');

// Mock steps for now - in a real scenario, we'd parse the Cucumber JSON report
const STEPS = [
    { text: "Hastane yönetim sistemine hoş geldiniz. Giriş testi başlıyor.", time: 0 },
    { text: "Hasta yönetim modülünde bilgi güncelleme işlemi yapılıyor.", time: 6 },
    { text: "Randevu sistemi açılıyor. Yeni randevu oluşturuluyor.", time: 11 },
    { text: "Çakışan randevular kontrol ediliyor ve engelleniyor.", time: 16 },
    { text: "Poliklinik modülünde hasta muayeneye alınıyor.", time: 23 },
    { text: "Laboratuvar için tetkik istemi gönderiliyor.", time: 28 },
    { text: "Lab sonuçları sisteme kaydediliyor.", time: 34 },
    { text: "Muhasebe modülünde fatura oluşturuluyor.", time: 39 },
    { text: "Sigorta payları otomatik hesaplanıyor.", time: 44 },
    { text: "Eczane stok yönetimi. İlaç çıkışı yapılıyor.", time: 49 },
    { text: "Personel yönetim panelinde yeni kayıt ekleniyor.", time: 54 },
    { text: "Sistem log kayıtları kontrol ediliyor. Test tamamlandı.", time: 59 }
];

async function generateAudio(text, index) {
    const audioPath = path.join(__dirname, `temp_audio_${index}.mp3`);

    if (!ELEVENLABS_API_KEY) {
        console.log(`No API Key. Generating silence for: "${text}"`);
        const { exec } = require('child_process');
        return new Promise((resolve, reject) => {
            exec(`${ffmpegPath} -f lavfi -i anullsrc=r=44100:cl=mono -t 2 -q:a 9 "${audioPath}" -y`, (error) => {
                if (error) reject(error);
                else resolve(audioPath);
            });
        });
    }

    try {
        const response = await axios({
            method: 'post',
            url: `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
            headers: {
                'xi-api-key': ELEVENLABS_API_KEY,
                'Content-Type': 'application/json',
            },
            data: {
                text: text,
                model_id: 'eleven_multilingual_v2',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.5,
                },
            },
            responseType: 'stream',
        });

        const writer = fs.createWriteStream(audioPath);
        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
            writer.on('finish', () => resolve(audioPath));
            writer.on('error', reject);
        });
    } catch (error) {
        console.error(`API Error for "${text}":`);
        if (error.response) {
            console.error(`Status: ${error.response.status}`);
            // Try to read stream error if possible, though difficult with responseType stream
            // For debugging, we might want to remove responseType stream temporarily if this persists, 
            // but let's assume status is enough for now.
            // Actually, if responseType is stream, error.response.data is a stream, so we can't JSON.stringify it easily.
        } else {
            console.error(error.message);
        }
        console.log("Falling back to silence.");
        const { exec } = require('child_process');
        return new Promise((resolve, reject) => {
            exec(`${ffmpegPath} -f lavfi -i anullsrc=r=44100:cl=mono -t 2 -q:a 9 "${audioPath}" -y`, (err) => {
                if (err) reject(err);
                else resolve(audioPath);
            });
        });
    }
}

async function main() {
    // Removed the exit on missing key, generateAudio now handles it by creating silence.

    console.log("Generating audio files...");
    const audioFiles = [];
    for (let i = 0; i < STEPS.length; i++) {
        const audioFile = await generateAudio(STEPS[i].text, i);
        audioFiles.push({ path: audioFile, time: STEPS[i].time });
    }

    console.log("Merging audio with video...");
    let command = ffmpeg(VIDEO_PATH);

    audioFiles.forEach(audio => {
        command = command.input(audio.path).seekInput(0).setStartTime(audio.time); // This is a simplified approach. Complex mixing might be needed.
        // A better approach for multiple audio overlays at specific times involves complex filter_complex.
        // For simplicity in this MVP, we might just concatenate or use a single audio track if possible.
        // But overlaying multiple audio clips at specific timestamps requires filter_complex.
    });

    // Constructing complex filter for mixing
    // [0:a] is original audio (if any), [1:a] is first voiceover, etc.
    // We need to delay each audio input.

    const inputs = audioFiles.map((_, i) => `[${i + 1}:a]adelay=${STEPS[i].time * 1000}|${STEPS[i].time * 1000}[a${i + 1}];`).join('');
    const mixInputs = audioFiles.map((_, i) => `[a${i + 1}]`).join('');
    const filterComplex = `${inputs}${mixInputs}amix=inputs=${audioFiles.length}[outa]`;

    // Re-building command for complex filter
    command = ffmpeg(VIDEO_PATH);
    audioFiles.forEach(audio => {
        command = command.input(audio.path);
    });

    command
        .complexFilter(filterComplex)
        .outputOptions('-map 0:v')       // Map video from first input (the original video)
        .outputOptions('-map [outa]')    // Map the mixed audio output
        .outputOptions('-c:v libx264')   // Re-encode video with libx264
        .outputOptions('-c:a aac')       // Encode audio as AAC
        .outputOptions('-shortest')      // Finish when shortest stream ends
        .output(OUTPUT_PATH)
        .on('end', () => {
            console.log('Processing finished!');
            console.log(`Output saved to: ${OUTPUT_PATH}`);
            // Cleanup temp files
            audioFiles.forEach(f => fs.unlinkSync(f.path));
        })
        .on('error', (err) => {
            console.error('Error:', err.message);
        })
        .run();
}

main();
