 
 import path from 'path';
import fs from 'fs/promises'; // Use promises for async read
import { pool } from '../db.js';
import { analyzeImage } from '../services/aiService.js';

const uploadFile = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file sent' });
    };

    try {
        const filepath = req.file.path;
        
        // 1. Save initial record to DB (ai_status = 'pending')
        const fileResult = await pool.query(
            `INSERT INTO mastery.uploads (user_id, filename, filepath) 
             VALUES($1, $2, $3) RETURNING id, filename, filepath`,
            [req.user.id, req.file.filename, filepath]
        );
        
        const newFile = fileResult.rows[0];

        // 2. Read the file from disk and convert to base64
        const imageBuffer = await fs.readFile(filepath);
        const base64Image = imageBuffer.toString('base64');

        // 3. Send to Groq AI
        // Note: req.file.mimetype gives us 'image/png' or 'image/jpeg'
        const aiDescription = await analyzeImage(base64Image, req.file.mimetype);

        // 4. Update the database with the AI result
        await pool.query(
            `UPDATE mastery.uploads 
             SET ai_description = $1, ai_status = 'completed' 
             WHERE id = $2`,
            [aiDescription, newFile.id]
        );

        // 5. Send the final response
        return res.status(201).json({
            success: true,
            message: 'File uploaded and analyzed successfully',
            data: {
                id: newFile.id,
                filename: newFile.filename,
                ai_description: aiDescription
            }
        });

    } catch (error) {
        // If AI fails, we should still tell the user the file was uploaded but analysis failed
        console.error("Upload/AI Error:", error);
        
        // Optional: Update DB to mark AI as failed
        if (req.file) {
            // We won't have newFile.id if the first query failed, so wrap in try/catch
        }
        
        next(error);
    }
};

export { uploadFile };