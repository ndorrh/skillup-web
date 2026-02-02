'use server'

import { cookies } from 'next/headers';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, deleteDoc, updateDoc, query, orderBy, addDoc } from 'firebase/firestore';
import { SignJWT, jwtVerify } from 'jose';
import { redirect } from 'next/navigation';

const SECRET_KEY = new TextEncoder().encode(process.env.ADMIN_SECRET || 'fallback-secret-key-change-me');
const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_PASS = process.env.ADMIN_PASSWORD;

// --- Auth Utilities (Unchanged) ---

export async function loginAdmin(prevState: any, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (username === ADMIN_USER && password === ADMIN_PASS) {
        const token = await new SignJWT({ role: 'admin' })
            .setProtectedHeader({ alg: 'HS256' })
            .setExpirationTime('24h')
            .sign(SECRET_KEY);

        (await cookies()).set('admin_session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24,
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
    } catch { return null; }
}

// --- Data Utilities ---

export async function getRegistrations() {
    const session = await getAdminSession();
    if (!session) throw new Error("Unauthorized");

    try {
        // Re-enabled orderBy now that we are confident or for general usage
        // usage of index might still be needed, so safe to use basic query first if unsure
        const q = query(collection(db, 'registrations')); // Keep simple for now
        const querySnapshot = await getDocs(q);

        const data = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        // Sort manually in JS if index is missing to avoid crash
        data.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        return { data };
    } catch (e: any) {
        console.error("Fetch error:", e);
        return { error: e.message };
    }
}

export async function createRegistration(data: any) {
    const session = await getAdminSession();
    if (!session) throw new Error("Unauthorized");

    try {
        const newDoc = {
            ...data,
            createdAt: new Date().toISOString(),
            status: 'pending' // Default status
        };
        await addDoc(collection(db, 'registrations'), newDoc);
        return { success: true };
    } catch (e) {
        return { error: "Failed to create" };
    }
}

export async function updateRegistration(id: string, data: any) {
    const session = await getAdminSession();
    if (!session) throw new Error("Unauthorized");

    try {
        await updateDoc(doc(db, 'registrations', id), data);
        return { success: true };
    } catch (e) {
        return { error: "Failed to update" };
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
