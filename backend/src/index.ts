import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { initializeDatabase } from './db/init.js';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

let db: any;

// Initialize database before starting server
async function startServer() {
    db = await initializeDatabase();

    // ================== PROGRAMS ==================
    app.get('/api/programs', async (req: Request, res: Response) => {
        try {
            const programs = await db.all('SELECT * FROM programs');
            const parsed = programs.map((p: any) => ({
                ...p,
                whoItIsFor: JSON.parse(p.who_it_is_for),
                benefits: JSON.parse(p.benefits),
                trainingApproach: JSON.parse(p.training_approach),
                featured: Boolean(p.featured),
            }));
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch programs' });
        }
    });

    app.get('/api/programs/:slug', async (req: Request, res: Response) => {
        try {
            const program = await db.get('SELECT * FROM programs WHERE slug = ?', req.params.slug);
            if (!program) {
                return res.status(404).json({ error: 'Program not found' });
            }
            const parsed = {
                ...program,
                whoItIsFor: JSON.parse(program.who_it_is_for),
                benefits: JSON.parse(program.benefits),
                trainingApproach: JSON.parse(program.training_approach),
                featured: Boolean(program.featured),
            };
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch program' });
        }
    });

    // ================== TRAINERS ==================
    app.get('/api/trainers', async (req: Request, res: Response) => {
        try {
            const trainers = await db.all('SELECT * FROM trainers');
            const parsed = trainers.map((t: any) => ({
                ...t,
                specializations: JSON.parse(t.specializations),
                certifications: JSON.parse(t.certifications),
                social: t.social ? JSON.parse(t.social) : undefined,
            }));
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch trainers' });
        }
    });

    app.get('/api/trainers/:slug', async (req: Request, res: Response) => {
        try {
            const trainer = await db.get('SELECT * FROM trainers WHERE slug = ?', req.params.slug);
            if (!trainer) {
                return res.status(404).json({ error: 'Trainer not found' });
            }
            const parsed = {
                ...trainer,
                specializations: JSON.parse(trainer.specializations),
                certifications: JSON.parse(trainer.certifications),
                social: trainer.social ? JSON.parse(trainer.social) : undefined,
            };
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch trainer' });
        }
    });

    // ================== MEMBERSHIP PLANS ==================
    app.get('/api/memberships', async (req: Request, res: Response) => {
        try {
            const plans = await db.all('SELECT * FROM membership_plans');
            const parsed = plans.map((p: any) => ({
                ...p,
                features: JSON.parse(p.features),
                addOns: p.add_ons ? JSON.parse(p.add_ons) : undefined,
                popular: Boolean(p.popular),
            }));
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch membership plans' });
        }
    });

    // ================== FACILITIES ==================
    app.get('/api/facilities', async (req: Request, res: Response) => {
        try {
            const facilities = await db.all('SELECT * FROM facilities');
            res.json(facilities);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch facilities' });
        }
    });

    // ================== GALLERY ==================
    app.get('/api/gallery', async (req: Request, res: Response) => {
        try {
            const images = await db.all('SELECT * FROM gallery_images');
            res.json(images);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch gallery images' });
        }
    });

    app.post('/api/gallery', async (req: Request, res: Response) => {
        try {
            const { category, src, alt } = req.body;
            const id = uuidv4().slice(0, 8);

            await db.run(
                'INSERT INTO gallery_images (id, category, src, alt) VALUES (?, ?, ?, ?)',
                [id, category, src, alt]
            );

            res.status(201).json({ id, category, src, alt });
        } catch (error) {
            res.status(500).json({ error: 'Failed to upload image' });
        }
    });

    // ================== TRANSFORMATIONS ==================
    app.get('/api/transformations', async (req: Request, res: Response) => {
        try {
            const transformations = await db.all('SELECT * FROM transformations');
            const parsed = transformations.map((t: any) => ({
                ...t,
                isDemo: Boolean(t.is_demo),
            }));
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch transformations' });
        }
    });

    app.post('/api/transformations', async (req: Request, res: Response) => {
        try {
            const { memberName, duration, program, story, beforeImage, afterImage } = req.body;
            const id = uuidv4().slice(0, 8);

            await db.run(
                `INSERT INTO transformations (id, member_name, duration, program, story, before_image, after_image, is_demo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [id, memberName, duration, program, story, beforeImage, afterImage, 0]
            );

            res.status(201).json({ id, memberName, duration, program, story, beforeImage, afterImage, isDemo: false });
        } catch (error) {
            res.status(500).json({ error: 'Failed to create transformation' });
        }
    });

    // ================== TESTIMONIALS ==================
    app.get('/api/testimonials', async (req: Request, res: Response) => {
        try {
            const testimonials = await db.all('SELECT * FROM testimonials');
            const parsed = testimonials.map((t: any) => ({
                ...t,
                isDemo: Boolean(t.is_demo),
            }));
            res.json(parsed);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch testimonials' });
        }
    });

    app.post('/api/testimonials', async (req: Request, res: Response) => {
        try {
            const { name, rating, quote, program } = req.body;
            const id = uuidv4().slice(0, 8);

            await db.run(
                'INSERT INTO testimonials (id, name, rating, quote, program, is_demo) VALUES (?, ?, ?, ?, ?, ?)',
                [id, name, rating, quote, program || null, 0]
            );

            res.status(201).json({ id, name, rating, quote, program, isDemo: false });
        } catch (error) {
            res.status(500).json({ error: 'Failed to create testimonial' });
        }
    });

    // ================== STATS ==================
    app.get('/api/stats', async (req: Request, res: Response) => {
        try {
            const stats = await db.all('SELECT * FROM stats');
            res.json(stats);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch stats' });
        }
    });

    // ================== FAQ ==================
    app.get('/api/faq', async (req: Request, res: Response) => {
        try {
            const faqs = await db.all('SELECT * FROM faq');
            res.json(faqs);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch FAQs' });
        }
    });

    app.get('/api/faq/:category', async (req: Request, res: Response) => {
        try {
            const faqs = await db.all('SELECT * FROM faq WHERE category = ?', req.params.category);
            res.json(faqs);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch FAQs' });
        }
    });

    // ================== FORMS ==================
    app.post('/api/trial-form', async (req: Request, res: Response) => {
        try {
            const { name, email, phone, age, fitnessGoal, experienceLevel, preferredSchedule, message } = req.body;
            const id = uuidv4().slice(0, 8);
            const referenceId = `FF-${Date.now().toString().slice(-6)}`;

            await db.run(
                `INSERT INTO trial_forms (id, name, email, phone, age, fitness_goal, experience_level, preferred_schedule, message, reference_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [id, name, email, phone, age || null, fitnessGoal || null, experienceLevel || null, preferredSchedule || null, message || null, referenceId]
            );

            console.log('Trial form submitted:', { id, name, email, referenceId });
            res.status(201).json({ success: true, referenceId });
        } catch (error) {
            console.error('Trial form error:', error);
            res.status(500).json({ error: 'Failed to submit trial form' });
        }
    });

    app.post('/api/contact-form', async (req: Request, res: Response) => {
        try {
            const { name, email, phone, subject, message } = req.body;
            const id = uuidv4().slice(0, 8);

            await db.run(
                `INSERT INTO contact_forms (id, name, email, phone, subject, message)
         VALUES (?, ?, ?, ?, ?, ?)`,
                [id, name, email, phone, subject, message]
            );

            console.log('Contact form submitted:', { id, name, email, subject });
            res.status(201).json({ success: true });
        } catch (error) {
            console.error('Contact form error:', error);
            res.status(500).json({ error: 'Failed to submit contact form' });
        }
    });

    // ================== HEALTH CHECK ==================
    app.get('/api/health', (req: Request, res: Response) => {
        res.json({ status: 'ok', message: 'Fitness Fortune Backend is running' });
    });

    // Start server
    app.listen(PORT, () => {
        console.log(`
╔══════════════════════════════════════════╗
║   Fitness Fortune Backend Running 🏋️‍♂️   ║
║   http://localhost:${PORT}                   ║
║   Database initialized ✓                 ║
╚══════════════════════════════════════════╝
    `);
    });
}

startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
