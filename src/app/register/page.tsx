import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RegistrationForm from "@/components/registration/RegistrationForm";
import { Suspense } from "react";

export const metadata = {
    title: "Join the Bootcamp | Skillup Academy",
    description: "Register for our 2-week intensive bootcamps.",
};

export default function RegisterPage() {
    return (
        <main>
            <Navbar />
            <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background)' }}>
                <Suspense fallback={<div className="container">Loading form...</div>}>
                    <RegistrationForm />
                </Suspense>
            </div>
            <Footer />
        </main>
    );
}
