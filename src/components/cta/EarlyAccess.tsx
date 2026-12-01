import { useId, useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";
import { Button, Container, Section } from "@/components/shared/ui";
import { cn } from "@/lib/format";
import { emptyForm as empty, validate, type FormErrors as Errors, type FormState } from "@/lib/earlyAccess";

function Field({
  id,
  label,
  error,
  children,
  optional,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.875rem] font-medium">
        {label} {optional ? <span className="font-normal text-muted">(optional)</span> : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] text-alert-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputCls = (bad: boolean) =>
  cn(
    "h-11 w-full rounded-control bg-surface px-3.5 text-[0.9375rem] shadow-control outline-none transition-shadow placeholder:text-subtle focus:shadow-[0_0_0_2px_var(--color-accent-ink)]",
    bad && "shadow-[0_0_0_1.5px_var(--color-alert)]",
  );

export function EarlyAccess() {
  const uid = useId();
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    // No backend is connected: nothing leaves the browser.
    setSubmitted(true);
  };

  const fid = (k: keyof FormState) => `${uid}-${k}`;
  const aria = (k: keyof FormState) => ({
    id: fid(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${fid(k)}-error` : undefined,
  });

  return (
    <Section id="early-access" labelledBy="cta-title" className="py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="reveal">
          <h2 id="cta-title" className="text-h2 font-medium text-balance">
            Spend less time managing operations. More time running your business.
          </h2>
          <p className="mt-5 max-w-[32rem] text-lede text-muted">
            We are looking for a small group of businesses to shape the first version. Tell us what slows you down.
          </p>
        </div>

        <div className="rounded-frame bg-surface p-6 shadow-frame sm:p-8">
          {submitted ? (
            <div role="status" className="py-6 text-center">
              <CircleCheck className="mx-auto size-10 text-accent" aria-hidden="true" />
              <p className="mt-4 text-[1.125rem] font-medium">Thanks, {values.name.trim().split(" ")[0]}. Your details passed validation.</p>
              <p className="mx-auto mt-2 max-w-[24rem] text-[0.875rem] text-muted">
                This is a demo confirmation: the early-access backend is not connected yet, so nothing was sent or stored.
              </p>
              <Button
                variant="secondary"
                className="mt-6"
                onClick={() => {
                  setValues(empty);
                  setSubmitted(false);
                }}
              >
                Start over
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-4" aria-describedby={`${uid}-note`}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={fid("name")} label="Name" error={errors.name}>
                  <input {...aria("name")} autoComplete="name" value={values.name} onChange={set("name")} className={inputCls(!!errors.name)} />
                </Field>
                <Field id={fid("email")} label="Work email" error={errors.email}>
                  <input {...aria("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} className={inputCls(!!errors.email)} />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={fid("company")} label="Company" error={errors.company}>
                  <input {...aria("company")} autoComplete="organization" value={values.company} onChange={set("company")} className={inputCls(!!errors.company)} />
                </Field>
                <Field id={fid("size")} label="Company size" error={errors.size}>
                  <select {...aria("size")} value={values.size} onChange={set("size")} className={inputCls(!!errors.size)}>
                    <option value="">Select</option>
                    <option>1–10 people</option>
                    <option>11–50 people</option>
                    <option>51–200 people</option>
                    <option>200+ people</option>
                  </select>
                </Field>
              </div>
              <Field id={fid("need")} label="What would you hand off first?" optional>
                <textarea
                  {...aria("need")}
                  rows={3}
                  value={values.need}
                  onChange={set("need")}
                  placeholder="For example: matching supplier invoices to orders"
                  className={cn(inputCls(false), "h-auto py-2.5")}
                />
              </Field>
              <Button type="submit" className="w-full">
                Join the early access list
              </Button>
              <p id={`${uid}-note`} className="text-center text-[0.75rem] text-muted">
                Demo form: submissions are validated in your browser and are not sent anywhere yet.
              </p>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}
