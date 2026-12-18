import { useState } from 'react';
import usePageMeta from '../components/usePageMeta';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

const HEAR_ABOUT_OPTIONS = [
    'Google Search',
    'LinkedIn',
    'Referral',
    'Social Media',
    'Other',
];

const fieldClasses =
    'w-full rounded-lg border border-coral bg-[#F4F0EB] px-4 py-2.5 text-sm text-gray-800 placeholder:text-coral-ink/60 focus:outline-none focus:ring-2 focus:ring-coral/40';

type Status = 'idle' | 'loading' | 'success' | 'error';

const Contact = () => {
    usePageMeta('Contact | Oendrila Roy', 'Get in touch with Oendrila Roy about a website, Shopify store, product design project or a full-time role.');
    const [status, setStatus] = useState<Status>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        if (!WEB3FORMS_ACCESS_KEY) {
            setStatus('error');
            return;
        }

        setStatus('loading');
        const formData = new FormData(form);
        formData.append('access_key', WEB3FORMS_ACCESS_KEY);
        formData.append('subject', `New enquiry from ${formData.get('name') || 'website visitor'}`);

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' },
            });
            const data = await res.json();
            if (data.success) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen w-full max-w-[1280px] mx-auto px-6 xs:px-4 md:px-16 py-16 md:py-24">
            <div className="max-w-xl mx-auto text-center">
                <h1 className="font-merriweather font-semibold text-3xl xs:text-2xl md:text-5xl text-garden leading-tight">
                    All great ideas are born from a conversation
                </h1>
                <p className="mt-2 md:mt-5 font-light text-coral-ink text-sm md:text-base max-w-sm mx-auto">
                    No matter what stage of the process you&rsquo;re in, I recommend getting in touch.
                </p>

                <form onSubmit={handleSubmit} className="mt-10 text-left space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-sm text-gray-700 mb-1.5">Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="Jane Smith"
                            className={fieldClasses}
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm text-gray-700 mb-1.5">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="jane@framer.com"
                            className={fieldClasses}
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm text-gray-700 mb-1.5">How can I help you?</label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            placeholder="Write your message here"
                            className={`${fieldClasses} resize-y`}
                        />
                    </div>

                    <div>
                        <label htmlFor="source" className="block text-sm text-gray-700 mb-1.5">How did you hear about me?</label>
                        <select id="source" name="source" defaultValue="" className={fieldClasses}>
                            <option value="" disabled>Select...</option>
                            {HEAR_ABOUT_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-2 text-center">
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="inline-block rounded-full bg-coral-deep px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9c4a35] disabled:opacity-60"
                        >
                            {status === 'loading' ? 'Sending...' : 'Submit form'}
                        </button>

                        {status === 'success' && (
                            <p className="mt-4 text-sm text-garden">
                                Thanks! Your message is on its way — I&rsquo;ll get back to you soon.
                            </p>
                        )}
                        {status === 'error' && (
                            <p className="mt-4 text-sm text-coral-ink">
                                Something went wrong sending that. Feel free to email me directly at{' '}
                                <a href="mailto:oendrilaroy96@gmail.com" className="underline">oendrilaroy96@gmail.com</a>.
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contact;
