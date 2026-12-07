import { useEffect, useState } from 'react';
import { BOOKING_URL, CONTACT_EMAIL } from '../utils/site';
import { 
    isValidEmail, 
    isDisposableEmail, 
    checkRateLimit, 
    setLastSubmissionTime, 
    containsSuspiciousContent, 
    isValidName 
} from '../utils/validation';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [validationErrors, setValidationErrors] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [honeypot, setHoneypot] = useState('');
    const [parts, setParts] = useState<string[]>([]);

    // The homepage project builder sends its picks here ("Send this to Kevin").
    useEffect(() => {
        const onPrefill = (e: Event) => {
            const picked = (e as CustomEvent<string[]>).detail ?? [];
            setParts(picked);
            setFormData((prev) => {
                const intro = `Hi Kevin, I'd like to build: ${picked.join(', ')}.\n\n`;
                const rest = prev.message.replace(/^Hi Kevin, I'd like to build: .*\.\n\n/, '');
                return { ...prev, message: intro + rest };
            });
        };
        window.addEventListener('kis:prefill', onPrefill);
        return () => window.removeEventListener('kis:prefill', onPrefill);
    }, []);

    // Validate individual fields
    const validateField = (name: string, value: string) => {
        let error = '';
        
        switch (name) {
            case 'name':
                if (!value.trim()) {
                    error = 'Full name is required';
                } else if (!isValidName(value.trim())) {
                    if (value.trim().length < 2) {
                        error = 'Name must be at least 2 characters';
                    } else if (value.trim().length > 50) {
                        error = 'Name must be less than 50 characters';
                    } else {
                        error = 'Name can only contain letters, spaces, hyphens, and apostrophes';
                    }
                } else if (containsSuspiciousContent(value)) {
                    error = 'Name contains invalid content';
                }
                break;
                
            case 'email':
                if (!value.trim()) {
                    error = 'Email address is required';
                } else if (!isValidEmail(value.trim())) {
                    error = 'Please enter a valid email address';
                } else if (isDisposableEmail(value.trim())) {
                    error = 'Please use a permanent email address';
                } else if (value.trim().length > 254) {
                    error = 'Email address is too long';
                }
                break;
                
            case 'message':
                if (!value.trim()) {
                    error = 'Message is required';
                } else if (value.trim().length < 10) {
                    error = 'Message must be at least 10 characters';
                } else if (value.trim().length > 2000) {
                    error = 'Message must be less than 2000 characters';
                } else if (containsSuspiciousContent(value)) {
                    error = 'Message contains invalid content';
                }
                break;
        }
        
        return error;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        // Update form data
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear validation error for this field if it exists
        if (validationErrors[name as keyof typeof validationErrors]) {
            setValidationErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const errors = {
            name: validateField('name', formData.name),
            email: validateField('email', formData.email),
            message: validateField('message', formData.message)
        };
        
        setValidationErrors(errors);
        return !errors.name && !errors.email && !errors.message;
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Check honeypot (spam protection)
        if (honeypot) {
            console.log('Spam detected');
            return;
        }
        
        // Check rate limiting
        if (!checkRateLimit()) {
            setValidationErrors(prev => ({
                ...prev,
                message: 'Please wait at least 1 minute between form submissions'
            }));
            return;
        }
        
        // Validate form
        if (!validateForm()) {
            return;
        }
        
        setIsSubmitting(true);
        setSubmitError('');
        console.log('Submitting form...');
        
        try {
            // Create FormData object
            const form = e.currentTarget;
            const formDataObj = new FormData(form);
            
            // Submit to Formspree
            const response = await fetch('https://formspree.io/f/mdoykbyg', {
                method: 'POST',
                body: formDataObj,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                console.log('Form submission succeeded!');
                setIsSuccess(true);
                setLastSubmissionTime();
                // Reset form
                setFormData({ name: '', email: '', message: '' });
            } else {
                const data = await response.json();
                if (data.errors) {
                    setSubmitError(data.errors.map((error: any) => error.message).join(', '));
                } else {
                    setSubmitError('Failed to send message. Please try again.');
                }
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setSubmitError('Network error. Please try again.');
        } finally {
            setIsSubmitting(false);
            console.log('Form submission finished');
        }
    };

    const field = 'w-full min-h-12 rounded-lg border bg-k-surface px-4 py-3 text-k-ink placeholder:text-k-muted/70 focus:border-k-ink focus:outline-none focus-visible:outline-[3px] focus-visible:outline-k-amber';
    const canSend = !isSubmitting && formData.name.trim() && formData.email.trim() && formData.message.trim();

    if (isSuccess) {
        return (
            <section id="contact" className="mx-auto max-w-3xl px-4 py-20">
                <div className="rounded-2xl border border-k-line bg-k-surface p-10" role="status">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-k-go text-white" aria-hidden="true">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <h2 className="font-wide mt-6 text-3xl font-extrabold text-k-ink">Message sent</h2>
                    <p className="mt-3 text-lg text-k-muted">
                        Thanks for reaching out. I&apos;ll reply within 24 hours with next steps and my direct number so we can set up a free call.
                    </p>
                    <button type="button" onClick={() => setIsSuccess(false)} className="mt-8 inline-flex min-h-12 items-center rounded-lg border border-k-ink/25 px-5 font-semibold text-k-ink hover:border-k-ink">
                        Send another message
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-20">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
                <div>
                    <h2 id="contact-title" className="font-wide text-3xl font-extrabold text-k-ink md:text-5xl">Let&apos;s build something together</h2>
                    <p className="mt-5 text-lg leading-relaxed text-k-muted">
                        Whether it&apos;s a brand-new idea or something online that just isn&apos;t working, tell me about it.
                        The first conversation is free, and you&apos;ll get a clear plan and quote before any work starts.
                    </p>
                    <dl className="mt-10 divide-y divide-k-line border-y border-k-line">
                        <div className="py-4">
                            <dt className="text-sm font-medium text-k-muted">Email</dt>
                            <dd><a href={`mailto:${CONTACT_EMAIL}`} className="text-lg font-semibold text-k-ink underline decoration-k-line decoration-2 underline-offset-4 hover:decoration-k-amber">{CONTACT_EMAIL}</a></dd>
                        </div>
                        <div className="py-4">
                            <dt className="text-sm font-medium text-k-muted">Free 30-minute call</dt>
                            <dd><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-k-ink underline decoration-k-line decoration-2 underline-offset-4 hover:decoration-k-amber">Pick a time on Cal.com<span className="sr-only"> (opens in a new tab)</span></a></dd>
                        </div>
                        <div className="py-4">
                            <dt className="text-sm font-medium text-k-muted">Prefer a phone call?</dt>
                            <dd className="text-k-ink">Send the form and I&apos;ll reply within 24 hours with my direct number.</dd>
                        </div>
                        <div className="py-4">
                            <dt className="text-sm font-medium text-k-muted">Based in</dt>
                            <dd className="text-k-ink">Toronto, working with clients anywhere in Canada</dd>
                        </div>
                    </dl>
                    <p className="mt-6 flex gap-4">
                        <a href="https://ca.linkedin.com/in/kevin-sajan" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-k-ink underline decoration-k-line decoration-2 underline-offset-4 hover:decoration-k-amber">LinkedIn</a>
                        <a href="https://github.com/kevsaj" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-k-ink underline decoration-k-line decoration-2 underline-offset-4 hover:decoration-k-amber">GitHub</a>
                    </p>
                </div>

                <div className="rounded-2xl border border-k-line bg-k-surface/70 p-6 md:p-8">
                    <form onSubmit={onSubmit} className="space-y-6" noValidate>
                        {/* Honeypot field for spam protection, hidden from people and screen readers */}
                        <div style={{ display: 'none' }} aria-hidden="true">
                            <label htmlFor="website">Website (leave blank):</label>
                            <input type="text" name="website" id="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
                        </div>

                        {parts.length > 0 && (
                            <div className="rounded-lg border border-k-amber/60 bg-k-amber/10 p-4">
                                <p className="text-sm font-semibold text-k-ink">From the project builder</p>
                                <p className="mt-1 text-sm text-k-muted">{parts.join(', ')}</p>
                                <input type="hidden" name="parts" value={parts.join(', ')} />
                            </div>
                        )}

                        <div>
                            <label htmlFor="name" className="mb-2 block font-medium text-k-ink">Your name <span className="text-k-muted">(required)</span></label>
                            <input type="text" name="name" id="name" required autoComplete="name" value={formData.name} onChange={handleInputChange} placeholder="Jane Smith"
                                aria-invalid={!!validationErrors.name} aria-describedby={validationErrors.name ? 'name-error' : undefined}
                                className={`${field} ${validationErrors.name ? 'border-red-600 dark:border-red-400' : 'border-k-line'}`} />
                            {validationErrors.name && <p id="name-error" className="mt-2 text-sm font-medium text-red-700 dark:text-red-300">{validationErrors.name}</p>}
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-2 block font-medium text-k-ink">Email <span className="text-k-muted">(required)</span></label>
                            <input type="email" name="email" id="email" required autoComplete="email" value={formData.email} onChange={handleInputChange} placeholder="you@company.com"
                                aria-invalid={!!validationErrors.email} aria-describedby={validationErrors.email ? 'email-error' : undefined}
                                className={`${field} ${validationErrors.email ? 'border-red-600 dark:border-red-400' : 'border-k-line'}`} />
                            {validationErrors.email && <p id="email-error" className="mt-2 text-sm font-medium text-red-700 dark:text-red-300">{validationErrors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="service" className="mb-2 block font-medium text-k-ink">What do you need help with? <span className="text-k-muted">(optional)</span></label>
                            <select name="service" id="service" defaultValue="" className={`${field} border-k-line`}>
                                <option value="">Choose one</option>
                                <option>Website</option>
                                <option>Web or mobile app</option>
                                <option>Shopify / online store</option>
                                <option>Game or interactive experience</option>
                                <option>API or integration</option>
                                <option>Database</option>
                                <option>Desktop tool / GUI</option>
                                <option>Automation</option>
                                <option>Reports, dashboards or data analysis</option>
                                <option>Branding & design</option>
                                <option>Marketing & online presence</option>
                                <option>Not sure yet / something else</option>
                            </select>
                        </div>

                        <div>
                            <div className="mb-2 flex items-baseline justify-between gap-3">
                                <label htmlFor="message" className="font-medium text-k-ink">Tell me about your project <span className="text-k-muted">(required)</span></label>
                                <span id="message-count" className="text-sm text-k-muted">{formData.message.length}/2000</span>
                            </div>
                            <textarea name="message" id="message" required rows={6} value={formData.message} onChange={handleInputChange}
                                placeholder="Hi Kevin, I run a small bakery and want an online store where customers can order ahead..."
                                aria-invalid={!!validationErrors.message} aria-describedby={`message-count${validationErrors.message ? ' message-error' : ''}`}
                                className={`${field} resize-y ${validationErrors.message ? 'border-red-600 dark:border-red-400' : 'border-k-line'}`} />
                            {validationErrors.message && <p id="message-error" className="mt-2 text-sm font-medium text-red-700 dark:text-red-300">{validationErrors.message}</p>}
                        </div>

                        <button type="submit" disabled={!canSend}
                            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-k-ink px-6 font-semibold text-k-bg transition-colors hover:bg-k-ink/85 disabled:cursor-not-allowed disabled:opacity-50">
                            {isSubmitting ? (
                                <>
                                    <svg className="-ml-1 mr-3 h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                    </svg>
                                    Sending…
                                </>
                            ) : 'Send message'}
                        </button>
                        {!canSend && !isSubmitting && (
                            <p className="-mt-3 text-sm text-k-muted">Fill in your name, email and a few words about the project to send.</p>
                        )}

                        <p className="text-sm text-k-muted">I only use your details to reply to you, usually within 24 hours.</p>

                        <div aria-live="assertive">
                            {(submitError || Object.values(validationErrors).some((error) => error)) && (
                                <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">
                                    {submitError || 'Please fix the fields marked above and try again.'}
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
