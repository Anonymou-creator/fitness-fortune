import { initializeDatabase } from './init.js';
import { v4 as uuidv4 } from 'uuid';

async function seedDatabase() {
    const db = await initializeDatabase();

    try {
        // Clear existing data
        await db.exec('DELETE FROM programs');
        await db.exec('DELETE FROM trainers');
        await db.exec('DELETE FROM membership_plans');
        await db.exec('DELETE FROM facilities');
        await db.exec('DELETE FROM stats');
        await db.exec('DELETE FROM transformations');
        await db.exec('DELETE FROM testimonials');
        await db.exec('DELETE FROM faq');

        // Seed Programs
        const programs = [
            {
                id: 'p1',
                slug: 'strength-training',
                title: 'Strength Training',
                short_description: 'Build raw, functional strength with structured progressive overload.',
                description: 'A structured strength program built around compound barbell and machine movements, progressive overload, and disciplined tracking so your numbers move up consistently, not randomly.',
                who_it_is_for: JSON.stringify(['Members who want measurable strength progress', 'Lifters returning after a break', 'Anyone tired of unstructured gym sessions']),
                benefits: JSON.stringify(['Progressive, trackable strength gains', 'Improved bone and joint resilience', 'Better posture and movement control', 'A clear weekly training structure']),
                training_approach: JSON.stringify(['Compound-lift foundation (squat, hinge, push, pull)', 'Progressive overload tracked session to session', 'Form-first coaching before load is added', 'Structured deload and recovery weeks']),
                icon: 'Dumbbell',
                featured: 1,
            },
            {
                id: 'p2',
                slug: 'muscle-building',
                title: 'Muscle Building',
                short_description: 'Hypertrophy-focused training to add lean, structured muscle.',
                description: 'A hypertrophy-oriented program combining volume, tempo control, and muscle-group targeting to help you build a more developed, proportionate physique over time.',
                who_it_is_for: JSON.stringify(['Members focused on physique development', 'Intermediate lifters plateauing on generic splits', 'Anyone training for aesthetic goals']),
                benefits: JSON.stringify(['Structured muscle-group split routines', 'Volume and tempo progression', 'Guidance on training-to-recovery balance']),
                training_approach: JSON.stringify(['Body-part or push/pull/legs split options', 'Controlled tempo and time-under-tension work', 'Periodic program review and adjustment']),
                icon: 'Flame',
                featured: 0,
            },
            {
                id: 'p3',
                slug: 'fat-loss',
                title: 'Fat Loss',
                short_description: 'Metabolic-focused training designed to support fat loss goals.',
                description: 'A combination of resistance training and conditioning work designed to help preserve lean muscle while supporting a calorie-deficit lifestyle. Paired with general nutrition guidance, not medical advice.',
                who_it_is_for: JSON.stringify(['Members working toward a leaner physique', 'Beginners wanting structured full-body sessions', 'Anyone combining training with a nutrition plan']),
                benefits: JSON.stringify(['Full-body resistance and conditioning blend', 'Muscle-preserving approach during a deficit', 'Consistent session structure to build a habit']),
                training_approach: JSON.stringify(['Full-body resistance circuits', 'Conditioning finishers each session', 'General nutrition and habit guidance (not medical advice)']),
                icon: 'Zap',
                featured: 0,
            },
            {
                id: 'p4',
                slug: 'weight-management',
                title: 'Weight Management',
                short_description: 'Sustainable, long-term training built around consistency.',
                description: 'A balanced, sustainable training structure for members who want steady, long-term weight management rather than short-term extremes — built around consistency and realistic habits.',
                who_it_is_for: JSON.stringify(['Members prioritising long-term consistency', 'Those returning to fitness after time away', 'Anyone who wants a sustainable routine, not a crash plan']),
                benefits: JSON.stringify(['Sustainable weekly training rhythm', 'Balanced strength and cardio mix', 'Habit-building approach over quick fixes']),
                training_approach: JSON.stringify(['Balanced resistance and cardio split', 'Gradual, sustainable progression', 'Regular check-ins on consistency, not just numbers']),
                icon: 'Activity',
                featured: 0,
            },
            {
                id: 'p5',
                slug: 'functional-training',
                title: 'Functional Training',
                short_description: 'Movement-based training that carries over into everyday life.',
                description: 'Multi-joint, movement-pattern based training that improves balance, coordination, and everyday strength — built for how your body actually moves, not just isolated muscles.',
                who_it_is_for: JSON.stringify(['Members wanting real-world strength and mobility', 'Athletes needing movement variety', 'Anyone recovering general fitness after inactivity']),
                benefits: JSON.stringify(['Improved balance and coordination', 'Better mobility across major joints', 'Training that supports daily movement, not just the gym']),
                training_approach: JSON.stringify(['Multi-planar, multi-joint movement patterns', 'Bodyweight, kettlebell and cable-based work', 'Mobility and stability integrated into every session']),
                icon: 'Move',
                featured: 0,
            },
            {
                id: 'p6',
                slug: 'personal-training',
                title: 'Personal Training',
                short_description: 'One-on-one coaching built entirely around your goals.',
                description: 'Fully individualised, one-on-one coaching with a dedicated trainer — program design, technique correction, and accountability built around your specific goals and schedule.',
                who_it_is_for: JSON.stringify(['Members who want individual attention', 'Beginners needing technique-first coaching', 'Anyone chasing a specific, time-bound goal']),
                benefits: JSON.stringify(['A fully customised training plan', 'Direct technique correction every session', 'Higher accountability and consistency']),
                training_approach: JSON.stringify(['1:1 goal-setting and assessment', 'Individually programmed sessions', 'Ongoing plan adjustments based on progress']),
                icon: 'UserCheck',
                featured: 1,
            },
            {
                id: 'p7',
                slug: 'beginner-program',
                title: 'Beginner Program',
                short_description: 'A confident, guided start for first-time gym members.',
                description: 'A guided introduction to training for members who are new to the gym — focused on form, confidence, and building a foundation before progressing to more advanced programs.',
                who_it_is_for: JSON.stringify(['First-time gym members', 'Anyone nervous about the gym floor', 'Members rebuilding a habit from zero']),
                benefits: JSON.stringify(['Judgement-free, guided introduction', 'Form and safety-first coaching', 'A clear on-ramp to other programs']),
                training_approach: JSON.stringify(['Equipment orientation and safety basics', 'Simple, repeatable full-body routines', 'Gradual introduction of load and complexity']),
                icon: 'Footprints',
                featured: 0,
            },
            {
                id: 'p8',
                slug: 'advanced-training',
                title: 'Advanced Training',
                short_description: 'High-intensity programming for experienced lifters.',
                description: 'Advanced periodisation and higher-intensity programming for experienced members who have outgrown general routines and want structured progression toward specific performance goals.',
                who_it_is_for: JSON.stringify(['Experienced lifters with a training history', 'Members chasing specific strength or physique targets', 'Anyone ready for structured periodisation']),
                benefits: JSON.stringify(['Periodised, goal-specific programming', 'Advanced technique refinement', 'Performance-focused progress tracking']),
                training_approach: JSON.stringify(['Periodised training blocks', 'Higher-intensity and higher-volume phases', 'Regular performance testing and plan revision']),
                icon: 'TrendingUp',
                featured: 0,
            },
            {
                id: 'p9',
                slug: 'general-fitness',
                title: 'General Fitness',
                short_description: 'Balanced, well-rounded training for overall health.',
                description: 'A well-rounded training structure that blends strength, cardio, and mobility for members whose goal is simply to stay fit, active, and consistent — without chasing a single specific outcome.',
                who_it_is_for: JSON.stringify(['Members with general health and fitness goals', 'Anyone wanting variety over specialisation', 'Members who train for wellbeing, not competition']),
                benefits: JSON.stringify(['Well-rounded weekly training mix', 'Improved overall fitness and energy', 'Flexible, sustainable structure']),
                training_approach: JSON.stringify(['Rotating strength, cardio and mobility sessions', 'Flexible session structure week to week', 'Focus on consistency over intensity']),
                icon: 'HeartPulse',
                featured: 0,
            },
        ];

        for (const program of programs) {
            await db.run(
                `INSERT INTO programs (id, slug, title, short_description, description, who_it_is_for, benefits, training_approach, icon, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [program.id, program.slug, program.title, program.short_description, program.description, program.who_it_is_for, program.benefits, program.training_approach, program.icon, program.featured]
            );
        }
        console.log('✓ Programs seeded');

        // Seed Trainers
        const trainers = [
            {
                id: 't1',
                slug: 'trainer-one',
                name: 'PLACEHOLDER — Trainer Name',
                role: 'Head Strength Coach',
                specializations: JSON.stringify(['Strength Training', 'Powerlifting Technique']),
                experience_years: 8,
                bio: 'Demo biography — to be replaced with verified trainer background, training philosophy and coaching specialities.',
                certifications: JSON.stringify(['PLACEHOLDER — Certification 1', 'PLACEHOLDER — Certification 2']),
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                social: JSON.stringify({ instagram: 'PLACEHOLDER — TO BE CONFIRMED' }),
                availability: 'PLACEHOLDER — TO BE CONFIRMED',
            },
            {
                id: 't2',
                slug: 'trainer-two',
                name: 'PLACEHOLDER — Trainer Name',
                role: 'Personal Training Lead',
                specializations: JSON.stringify(['Personal Training', 'Fat Loss']),
                experience_years: 6,
                bio: 'Demo biography — to be replaced with verified trainer background, training philosophy and coaching specialities.',
                certifications: JSON.stringify(['PLACEHOLDER — Certification 1']),
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                social: JSON.stringify({ instagram: 'PLACEHOLDER — TO BE CONFIRMED' }),
                availability: 'PLACEHOLDER — TO BE CONFIRMED',
            },
            {
                id: 't3',
                slug: 'trainer-three',
                name: 'PLACEHOLDER — Trainer Name',
                role: 'Functional Training Coach',
                specializations: JSON.stringify(['Functional Training', 'Mobility']),
                experience_years: 5,
                bio: 'Demo biography — to be replaced with verified trainer background, training philosophy and coaching specialities.',
                certifications: JSON.stringify(['PLACEHOLDER — Certification 1', 'PLACEHOLDER — Certification 2']),
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                social: JSON.stringify({ facebook: 'PLACEHOLDER — TO BE CONFIRMED' }),
                availability: 'PLACEHOLDER — TO BE CONFIRMED',
            },
            {
                id: 't4',
                slug: 'trainer-four',
                name: 'PLACEHOLDER — Trainer Name',
                role: 'Hypertrophy Coach',
                specializations: JSON.stringify(['Muscle Building', 'Advanced Training']),
                experience_years: 7,
                bio: 'Demo biography — to be replaced with verified trainer background, training philosophy and coaching specialities.',
                certifications: JSON.stringify(['PLACEHOLDER — Certification 1']),
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                social: JSON.stringify({ instagram: 'PLACEHOLDER — TO BE CONFIRMED' }),
                availability: 'PLACEHOLDER — TO BE CONFIRMED',
            },
            {
                id: 't5',
                slug: 'trainer-five',
                name: 'PLACEHOLDER — Trainer Name',
                role: 'Beginner Program Coach',
                specializations: JSON.stringify(['Beginner Program', 'General Fitness']),
                experience_years: 4,
                bio: 'Demo biography — to be replaced with verified trainer background, training philosophy and coaching specialities.',
                certifications: JSON.stringify(['PLACEHOLDER — Certification 1']),
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                social: JSON.stringify({ instagram: 'PLACEHOLDER — TO BE CONFIRMED' }),
                availability: 'PLACEHOLDER — TO BE CONFIRMED',
            },
            {
                id: 't6',
                slug: 'trainer-six',
                name: 'PLACEHOLDER — Trainer Name',
                role: 'Weight Management Coach',
                specializations: JSON.stringify(['Weight Management', 'General Fitness']),
                experience_years: 6,
                bio: 'Demo biography — to be replaced with verified trainer background, training philosophy and coaching specialities.',
                certifications: JSON.stringify(['PLACEHOLDER — Certification 1', 'PLACEHOLDER — Certification 2']),
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
                social: JSON.stringify({ linkedin: 'PLACEHOLDER — TO BE CONFIRMED' }),
                availability: 'PLACEHOLDER — TO BE CONFIRMED',
            },
        ];

        for (const trainer of trainers) {
            await db.run(
                `INSERT INTO trainers (id, slug, name, role, specializations, experience_years, bio, certifications, image, social, availability)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [trainer.id, trainer.slug, trainer.name, trainer.role, trainer.specializations, trainer.experience_years, trainer.bio, trainer.certifications, trainer.image, trainer.social, trainer.availability]
            );
        }
        console.log('✓ Trainers seeded');

        // Seed Membership Plans
        const membershipPlans = [
            {
                id: 'm1',
                name: 'Monthly',
                duration: 'Monthly',
                price: '₹X,XXX',
                price_note: 'per month · placeholder price',
                popular: 0,
                features: JSON.stringify([
                    { label: 'Full gym floor access', included: true },
                    { label: 'Locker & changing room access', included: true },
                    { label: 'Group session access', included: true },
                    { label: 'Personal training sessions', included: false },
                    { label: 'Nutrition guidance', included: false },
                ]),
                add_ons: null,
            },
            {
                id: 'm2',
                name: 'Quarterly',
                duration: 'Quarterly',
                price: '₹X,XXX',
                price_note: 'per quarter · placeholder price',
                popular: 1,
                features: JSON.stringify([
                    { label: 'Full gym floor access', included: true },
                    { label: 'Locker & changing room access', included: true },
                    { label: 'Group session access', included: true },
                    { label: '2 personal training sessions', included: true },
                    { label: 'Nutrition guidance', included: false },
                ]),
                add_ons: JSON.stringify(['Additional personal training sessions available']),
            },
            {
                id: 'm3',
                name: 'Half-Yearly',
                duration: 'Half-Yearly',
                price: '₹X,XXX',
                price_note: 'per 6 months · placeholder price',
                popular: 0,
                features: JSON.stringify([
                    { label: 'Full gym floor access', included: true },
                    { label: 'Locker & changing room access', included: true },
                    { label: 'Group session access', included: true },
                    { label: '4 personal training sessions', included: true },
                    { label: 'Nutrition guidance', included: true },
                ]),
                add_ons: JSON.stringify(['Additional personal training sessions available']),
            },
        ];

        for (const plan of membershipPlans) {
            await db.run(
                `INSERT INTO membership_plans (id, name, duration, price, price_note, popular, features, add_ons)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [plan.id, plan.name, plan.duration, plan.price, plan.price_note, plan.popular, plan.features, plan.add_ons]
            );
        }
        console.log('✓ Membership Plans seeded');

        // Seed Facilities
        const facilities = [
            { id: 'f1', name: 'Strength Equipment', description: 'A dedicated zone for barbell and machine-based strength work.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop', icon: 'Dumbbell' },
            { id: 'f2', name: 'Cardio Zone', description: 'A cardio section for conditioning and endurance training.', image: 'https://images.unsplash.com/photo-1552821206-e85c0bde4f60?w=400&h=300&fit=crop', icon: 'HeartPulse' },
            { id: 'f3', name: 'Free Weights', description: 'An open free-weights area for compound and accessory lifts.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop', icon: 'Weight' },
            { id: 'f4', name: 'Functional Training', description: 'Space built for movement-based, multi-planar training.', image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop', icon: 'Move' },
            { id: 'f5', name: 'Personal Training Area', description: 'A focused area for one-on-one coaching sessions.', image: 'https://images.unsplash.com/photo-1549576528-86c4dcad8f4f?w=400&h=300&fit=crop', icon: 'UserCheck' },
            { id: 'f6', name: 'Changing Area', description: 'Clean, private changing facilities for members.', image: 'https://images.unsplash.com/photo-1576091160550-112173fac74d?w=400&h=300&fit=crop', icon: 'DoorOpen' },
            { id: 'f7', name: 'Reception', description: 'A welcoming front-of-house reception and enquiry point.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop', icon: 'Building2' },
            { id: 'f8', name: 'Training Floor', description: 'The main training floor for structured program sessions.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop', icon: 'LayoutGrid' },
        ];

        for (const facility of facilities) {
            await db.run(
                `INSERT INTO facilities (id, name, description, image, icon)
         VALUES (?, ?, ?, ?, ?)`,
                [facility.id, facility.name, facility.description, facility.image, facility.icon]
            );
        }
        console.log('✓ Facilities seeded');

        // Seed Stats
        const stats = [
            { id: 's1', label: 'Training Programs', value: '10', suffix: '+' },
            { id: 's2', label: 'Opening Hours', value: '6 AM - 10 PM', suffix: null },
            { id: 's3', label: 'Public Rating', value: '4.8', suffix: '★' },
            { id: 's4', label: 'Google Reviews', value: '100', suffix: '+' },
        ];

        for (const stat of stats) {
            await db.run(
                `INSERT INTO stats (id, label, value, suffix)
         VALUES (?, ?, ?, ?)`,
                [stat.id, stat.label, stat.value, stat.suffix]
            );
        }
        console.log('✓ Stats seeded');

        // Seed Transformations
        const transformations = [
            {
                id: 'tr1',
                member_name: 'Demo Member A',
                duration: '4 months (demo timeframe)',
                program: 'Fat Loss',
                story: 'Demo story placeholder — to be replaced with a real, consented member transformation story.',
                before_image: 'https://images.unsplash.com/photo-1590127957837-0e4e5eabf3b1?w=400&h=500&fit=crop',
                after_image: 'https://images.unsplash.com/photo-1579544350793-b97f1f3b8cd3?w=400&h=500&fit=crop',
                is_demo: 1,
            },
            {
                id: 'tr2',
                member_name: 'Demo Member B',
                duration: '6 months (demo timeframe)',
                program: 'Muscle Building',
                story: 'Demo story placeholder — to be replaced with a real, consented member transformation story.',
                before_image: 'https://images.unsplash.com/photo-1590127957837-0e4e5eabf3b1?w=400&h=500&fit=crop',
                after_image: 'https://images.unsplash.com/photo-1579544350793-b97f1f3b8cd3?w=400&h=500&fit=crop',
                is_demo: 1,
            },
            {
                id: 'tr3',
                member_name: 'Demo Member C',
                duration: '3 months (demo timeframe)',
                program: 'Strength Training',
                story: 'Demo story placeholder — to be replaced with a real, consented member transformation story.',
                before_image: 'https://images.unsplash.com/photo-1590127957837-0e4e5eabf3b1?w=400&h=500&fit=crop',
                after_image: 'https://images.unsplash.com/photo-1579544350793-b97f1f3b8cd3?w=400&h=500&fit=crop',
                is_demo: 1,
            },
        ];

        for (const transformation of transformations) {
            await db.run(
                `INSERT INTO transformations (id, member_name, duration, program, story, before_image, after_image, is_demo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [transformation.id, transformation.member_name, transformation.duration, transformation.program, transformation.story, transformation.before_image, transformation.after_image, transformation.is_demo]
            );
        }
        console.log('✓ Transformations seeded');

        // Seed Testimonials
        const testimonials = [
            { id: 'te1', name: 'Demo Reviewer 1', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Strength Training', is_demo: 1 },
            { id: 'te2', name: 'Demo Reviewer 2', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Personal Training', is_demo: 1 },
            { id: 'te3', name: 'Demo Reviewer 3', rating: 4, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Fat Loss', is_demo: 1 },
            { id: 'te4', name: 'Demo Reviewer 4', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Functional Training', is_demo: 1 },
            { id: 'te5', name: 'Demo Reviewer 5', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'General Fitness', is_demo: 1 },
        ];

        for (const testimonial of testimonials) {
            await db.run(
                `INSERT INTO testimonials (id, name, rating, quote, program, is_demo)
         VALUES (?, ?, ?, ?, ?, ?)`,
                [testimonial.id, testimonial.name, testimonial.rating, testimonial.quote, testimonial.program, testimonial.is_demo]
            );
        }
        console.log('✓ Testimonials seeded');

        // Seed FAQs
        const faqs = [
            { id: 'f1', question: 'Do I need prior gym experience to join?', answer: 'No. We offer a dedicated Beginner Program with guided, form-first coaching, so members with no prior experience can start confidently.', category: 'General' },
            { id: 'f2', question: 'Can I try a session before joining a membership?', answer: 'Yes — you can book a free trial session through our Free Trial page and experience the gym before committing to a plan.', category: 'General' },
            { id: 'f3', question: 'Do you offer personal training?', answer: 'Yes, personal training is available both as a standalone program and as an add-on to select membership plans.', category: 'Programs' },
            { id: 'f4', question: 'What are your opening hours?', answer: 'We are open daily from 6 AM to 10 PM.', category: 'General' },
            { id: 'f5', question: 'How do I find current membership pricing?', answer: 'Please visit our Membership page or contact us directly — verified current pricing is confirmed at enquiry.', category: 'Membership' },
            { id: 'f6', question: 'Can I upgrade my membership later?', answer: 'Yes, memberships can typically be upgraded — please confirm the process with our front desk team.', category: 'Membership' },
            { id: 'f7', question: 'Is personal training included in every plan?', answer: 'Personal training is included in select plans and available as an add-on for others. See each plan for details.', category: 'Membership' },
            { id: 'f8', question: 'Are there any joining or registration fees?', answer: 'Any additional fees will be confirmed at the time of enquiry — pricing shown here is a placeholder pending confirmation.', category: 'Membership' },
            { id: 'f9', question: 'Can I pause or freeze my membership?', answer: 'Membership pause/freeze policies will be confirmed directly with the gym — please contact us for details.', category: 'Membership' },
        ];

        for (const faq of faqs) {
            await db.run(
                `INSERT INTO faq (id, question, answer, category)
         VALUES (?, ?, ?, ?)`,
                [faq.id, faq.question, faq.answer, faq.category]
            );
        }
        console.log('✓ FAQs seeded');

        console.log('\n✅ Database seeded successfully!');
        await db.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        await db.close();
        process.exit(1);
    }
}

seedDatabase();
