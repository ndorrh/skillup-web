'use server'

import { db } from '@/lib/firebaseAdmin';
import { redirect } from 'next/navigation';

export type ActionState = {
    error?: string;
    success?: boolean;
    message?: string;
}

export async function submitRegistration(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const rawData = {
        fullName: formData.get('fullName') as string,
        gender: formData.get('gender') as string,
        ageRange: formData.get('ageRange') as string,
        city: formData.get('city') as string,
        phone: formData.get('phone') as string,
        email: formData.get('email') as string,
        program: formData.get('program') as string,
        schedule: formData.get('schedule') as string,
        skillLevel: formData.get('skillLevel') as string,
        laptop: formData.get('laptop') as string,
        internet: formData.get('internet') as string,
        goal: formData.getAll('goal') as string[],
        projectIdea: formData.get('projectIdea') as string,
        paymentMethod: formData.get('paymentMethod') as string,
        createdAt: new Date().toISOString(),
    };

    // Basic Validation
    if (!rawData.fullName || !rawData.email || !rawData.phone) {
        return { error: 'Please fill in all required fields.' };
    }

    try {
        if (db) {
            await db.collection('registrations').add(rawData);
        } else {
            console.log('Mock DB Save:', rawData);
            // Simulate delay
            await new Promise(r => setTimeout(r, 1000));
        }
    } catch (e) {
        console.error(e);
        return { error: 'Failed to submit registration. Please try again.' };
    }

    // Return success state
    return { success: true };
}
