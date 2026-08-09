import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Check } from "lucide-react";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import FormSuccess from "./FormSuccess";
import { Button } from "@/components/common/Button";
import { eligibilitySchema, EligibilityFormValues } from "@/lib/validation";
import { visaTypeOptions } from "@/data/services";
import { countryOptions } from "@/data/destinations";
import { submitEligibilityForm } from "@/services/leadService";
import { cn } from "@/lib/utils";

type StepFields = (keyof EligibilityFormValues)[];

const steps: { title: string; fields: StepFields }[] = [
  { title: "Visa Type", fields: ["visaType"] },
  { title: "Destination", fields: ["preferredCountry"] },
  { title: "Your Details", fields: ["fullName", "phone", "email"] },
  { title: "Background", fields: ["background"] },
];

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};

const SUBMIT_COOLDOWN_SECONDS = 15;

export default function EligibilityForm() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const timer = setTimeout(() => setCooldownRemaining((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldownRemaining]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<EligibilityFormValues>({ resolver: zodResolver(eligibilitySchema), mode: "onTouched" });

  const isLastStep = step === steps.length - 1;
  const stepRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // Focus the first field of the new step — helps keyboard and screen-reader users
    // land somewhere sensible instead of staying on the "Continue" button. Skipped on
    // initial mount so the page doesn't auto-scroll down to the form on load.
    const firstField = stepRef.current?.querySelector<HTMLElement>("input, textarea, [role='combobox']");
    firstField?.focus({ preventScroll: true });
  }, [step]);

  const goNext = async () => {
    const valid = await trigger(steps[step].fields);
    if (!valid) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const onSubmit = async (values: EligibilityFormValues) => {
    setSubmitError(null);
    const result = await submitEligibilityForm(values);
    if (result.success) {
      setSubmitted(true);
      setCooldownRemaining(SUBMIT_COOLDOWN_SECONDS);
    } else {
      setSubmitError(result.message);
    }
  };

  if (submitted) {
    return (
      <FormSuccess
        cooldownRemaining={cooldownRemaining}
        onReset={() => {
          if (cooldownRemaining > 0) return;
          reset();
          setStep(0);
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <div>
      {/* Progress */}
      <div
        className="mb-8 flex items-center gap-2"
        role="progressbar"
        aria-label={`Step ${step + 1} of ${steps.length}: ${steps[step].title}`}
        aria-valuenow={step + 1}
        aria-valuemin={1}
        aria-valuemax={steps.length}
      >
        {steps.map((s, i) => (
          <div key={s.title} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                i < step
                  ? "bg-green-600 text-white"
                  : i === step
                  ? "bg-navy-600 text-white"
                  : "bg-navy-50 text-migdark/40"
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-navy-50">
                <motion.div
                  className="h-full bg-green-600"
                  initial={false}
                  animate={{ width: i < step ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mb-6 text-xs font-semibold uppercase tracking-wide text-green-700">
        Step {step + 1} of {steps.length} · {steps[step].title}
      </p>

      <form
        onSubmit={(e) => {
          if (!isLastStep) {
            e.preventDefault();
            goNext();
            return;
          }
          handleSubmit(onSubmit)(e);
        }}
        noValidate
      >
        <motion.div layout className="relative overflow-hidden" transition={{ layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}>
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={step}
              ref={stepRef}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {step === 0 && (
                <Controller
                  name="visaType"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <FormSelect
                      label="Visa Type"
                      name="visaType"
                      options={visaTypeOptions}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={errors.visaType?.message}
                    />
                  )}
                />
              )}

              {step === 1 && (
                <Controller
                  name="preferredCountry"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <FormSelect
                      label="Preferred Country"
                      name="preferredCountry"
                      options={countryOptions}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={errors.preferredCountry?.message}
                    />
                  )}
                />
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <FormInput label="Full Name" placeholder="Your full name" error={errors.fullName?.message} {...register("fullName")} />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <FormInput label="Phone / WhatsApp" placeholder="05XXXXXXXX" error={errors.phone?.message} {...register("phone")} />
                      {!errors.phone && (
                        <p className="mt-1.5 text-xs text-migdark/45">
                          e.g. 0501234567 or +966501234567
                        </p>
                      )}
                    </div>
                    <FormInput label="Email Address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
                  </div>
                </div>
              )}

              {step === 3 && (
                <FormInput
                  label="Your Background"
                  as="textarea"
                  placeholder="Tell us about your qualifications, experience and travel history"
                  error={errors.background?.message}
                  {...register("background")}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {submitError && (
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <Button type="button" variant="ghost" onClick={goBack}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          ) : (
            <span />
          )}

          {isLastStep ? (
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Assessment"}
            </Button>
          ) : (
            <Button type="submit" size="lg">
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
