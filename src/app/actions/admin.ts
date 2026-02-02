'use server'

import { cookies } from 'next/headers';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, deleteDoc, updateDoc, query, orderBy, limit, startAfter } from 'firebase/firestore';
import { SignJWT, jwtVerify } from 'jose';
import { redirect } from 'next/navigation';

const SECRET_KEY = new TextEncoder().encode(process.env.ADMIN_SECRET || 'fallback-secret-key-change-me');
const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_PASS = process.env.ADMIN_PASSWORD;

// --- Auth Utilities ---

export async function loginAdmin(prevState: any, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (username === ADMIN_USER && password === ADMIN_PASS) {
        // Create JWT
        const token = await new SignJWT({ role: 'admin' })
            .setProtectedHeader({ alg: 'HS256' })
            .setExpirationTime('24h')
            .sign(SECRET_KEY);

        // Set Cookie
        (await cookies()).set('admin_session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24, // 24 hours
            path: '/',
        });

        return { success: true };
    }

    return { error: 'Invalid credentials' };
}

export async function logoutAdmin() {
    (await cookies()).delete('admin_session');
    redirect('/admin/login');
}

export async function getAdminSession() {
    const session = (await cookies()).get('admin_session')?.value;
    if (!session) return null;

    try {
        const { payload } = await jwtVerify(session, SECRET_KEY);
        return payload;
    } catch (error) {
        return null;
    }
}

// --- Data Utilities ---

export async function getRegistrations() {
    // Check Auth first
    const session = await getAdminSession();
    if (!session) throw new Error("Unauthorized");

    try {
        // Fetch all for simplicity (mocking pagination for now since Firestore client SDK cursor needs object ref)
        // In a real large app, we'd pass the cursor ID.
        const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        const data = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return { data };
    } catch (e) {
        console.error("Error fetching registrations:", e);
        return { error: "Failed to fetch data" };
    }
}

export async function deleteRegistration(id: string) {
    const session = await getAdminSession();
    if (!session) throw new Error("Unauthorized");

    try {
        await deleteDoc(doc(db, 'registrations', id));
        return { success: true };
    } catch (e) {
        return { error: "Failed to delete" };
    }
}

export async function updateRegistrationStatus(id: string, status: string) {
    const session = await getAdminSession();
    if (!session) throw new Error("Unauthorized");

    try {
        await updateDoc(doc(db, 'registrations', id), { status });
        return { success: true };
    } catch (e) {
        return { error: "Failed to update" };
    }
}
