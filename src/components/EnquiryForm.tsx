import { useEffect, useRef, useState, type FormEvent } from 'react';

interface Props {
  services: { slug: string; name: string }[];
  email: string;
  phoneLabel: string;
  whatsapp: string;
}

const GENERAL = 'General Consultation';
type Errors = Partial<Record<'name' | 'phone' | 'email', string>>;

export default function EnquiryForm({ services, email, phoneLabel, whatsapp }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [ready, setReady] = useState(false);
  const [service, setService] = useState(GENERAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState('');

  // Service pages link to /?service=<slug>#contact
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    const match = services.find((s) => s.slug === slug);
    if (match) setService(match.name);
    setReady(true);
  }, [services]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    const found: Errors = {};
    if (!value('name')) found.name = 'Please enter your name.';
    if (value('phone').replace(/\D/g, '').length < 7) found.phone = 'Please enter a valid phone or WhatsApp number.';
    if (value('email') && !/^\S+@\S+\.\S+$/.test(value('email'))) found.email = 'Please check this email address.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus('');
      form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const message = [
      'Hello SALAMABDUS,',
      '',
      `Name: ${value('name')}`,
      `Phone/WhatsApp: ${value('phone')}`,
      ...(value('email') ? [`Email: ${value('email')}`] : []),
      `Service: ${service}`,
      ...(value('message') ? [`Details: ${value('message')}`] : []),
    ].join('\n');

    if (submitter?.value === 'email') {
      const subject = `Consultancy enquiry: ${service} (${value('name')})`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      setStatus(`Opening your email app. If nothing opened, write to ${email}.`);
    } else {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      setStatus(`Your message is ready in WhatsApp. Press send there to finish, or call ${phoneLabel}.`);
    }
  }

  const field = (name: keyof Errors) => ({
    id: `f-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] && <span className="error" id={`e-${name}`}>{errors[name]}</span>;

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="f-name">Full name *</label>
        <input {...field('name')} type="text" autoComplete="name" required />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone / WhatsApp *</label>
        <input {...field('phone')} type="tel" autoComplete="tel" required placeholder="+880 1XXX-XXXXXX" />
        {error('phone')}
      </div>
      <div className="field">
        <label htmlFor="f-email">Email address</label>
        <input {...field('email')} type="email" autoComplete="email" />
        {error('email')}
      </div>
      <div className="field">
        <label htmlFor="f-service">Service needed</label>
        <select id="f-service" name="service" value={service} onChange={(e) => setService(e.target.value)}>
          <option>{GENERAL}</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="f-message">Brief details</label>
        <textarea id="f-message" name="message" rows={4} placeholder="Your company stage, timeline or question" />
      </div>
      <div className="actions wide">
        <button className="btn primary" type="submit" value="whatsapp" disabled={!ready}>Send via WhatsApp</button>
        <button className="btn outline" type="submit" value="email" disabled={!ready}>Send by email</button>
      </div>
      <p className="status wide" role="status">{status}</p>
    </form>
  );
}
