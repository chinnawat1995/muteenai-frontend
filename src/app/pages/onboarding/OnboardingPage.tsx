import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ChevronLeft } from "lucide-react";
import { Gender, Interest } from "@/enums";
import { useSubmitOnboarding } from "@/hooks/useOnboarding";
import { getZodiac, isValidBirthDate } from "@/utils/zodiac";
import { CrystalOrb } from "@/components/shared/CrystalOrb";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const TOTAL_STEPS = 4; // data steps (the welcome screen is step 0)

const schema = z.object({
  name: z.string().trim().min(1).max(40),
  gender: z.nativeEnum(Gender),
  birthDate: z.string().refine(isValidBirthDate),
  interests: z.array(z.nativeEnum(Interest)).min(1),
  notifications: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

/** Which fields must validate before advancing past each data step. */
const STEP_FIELDS: Record<number, (keyof FormValues)[]> = {
  1: ["name", "gender"],
  2: ["birthDate"],
  3: ["interests"],
};

const GENDERS: { value: Gender; key: string }[] = [
  { value: Gender.Female, key: "genderFemale" },
  { value: Gender.Male, key: "genderMale" },
  { value: Gender.Other, key: "genderOther" },
];

const INTERESTS: Interest[] = [
  Interest.Love,
  Interest.Career,
  Interest.Money,
  Interest.Health,
  Interest.Luck,
];

export function OnboardingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const submit = useSubmitOnboarding();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", birthDate: "", interests: [], notifications: true },
  });

  const gender = watch("gender");
  const birthDate = watch("birthDate");
  const interests = watch("interests");
  const notifications = watch("notifications");
  const today = new Date().toISOString().slice(0, 10);

  async function goNext() {
    const fields = STEP_FIELDS[step];
    if (fields && !(await trigger(fields))) return;
    setDirection("forward");
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function goBack() {
    setDirection("back");
    setStep((s) => Math.max(s - 1, 0));
  }

  function toggleInterest(value: Interest) {
    const next = interests.includes(value)
      ? interests.filter((i) => i !== value)
      : [...interests, value];
    setValue("interests", next, { shouldValidate: true });
  }

  const onSubmit = handleSubmit((values) => {
    submit.mutate(values, { onSuccess: () => navigate({ to: "/home" }) });
  });

  return (
    <div className="bg-starfield text-cream pt-safe flex h-full flex-col px-6 pb-6">
      {/* header: back + progress dots */}
      <div className="flex h-9 flex-none items-center">
        {step > 0 && !submit.isPending && (
          <button
            type="button"
            onClick={goBack}
            aria-label={t("onboarding.back")}
            className="-ml-2 flex h-9 w-9 items-center justify-center rounded-full text-white/70 active:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {step > 0 && (
          <div className="ml-2 flex flex-1 items-center gap-1.5">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all",
                  i + 1 === step ? "bg-gold" : i + 1 < step ? "bg-gold/60" : "bg-white/20",
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* step content — keyed so each step replays the slide+fade transition */}
      <div className="flex flex-1 flex-col justify-center">
        <div
          key={step}
          className={cn("w-full", direction === "back" ? "animate-step-back" : "animate-step-in")}
        >
          {step === 0 && <WelcomeStep />}

          {step === 1 && (
            <StepShell
              title={t("onboarding.identity.title")}
              subtitle={t("onboarding.identity.subtitle")}
            >
              <label className="mb-1.5 block text-xs font-semibold text-white/70">
                {t("onboarding.identity.nameLabel")}
              </label>
              <input
                {...register("name")}
                autoFocus
                placeholder={t("onboarding.identity.namePlaceholder")}
                className="text-cream focus:border-gold w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5
                  text-base placeholder:text-white/35 focus:outline-none"
              />
              {errors.name && <FieldError>{t("onboarding.errors.name")}</FieldError>}

              <label className="mt-5 mb-1.5 block text-xs font-semibold text-white/70">
                {t("onboarding.identity.genderLabel")}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {GENDERS.map(({ value, key }) => (
                  <OptionCard
                    key={value}
                    active={gender === value}
                    onClick={() => setValue("gender", value, { shouldValidate: true })}
                  >
                    {t(`onboarding.identity.${key}`)}
                  </OptionCard>
                ))}
              </div>
              {errors.gender && <FieldError>{t("onboarding.errors.gender")}</FieldError>}
            </StepShell>
          )}

          {step === 2 && (
            <StepShell
              title={t("onboarding.birth.title")}
              subtitle={t("onboarding.birth.subtitle")}
            >
              <label className="mb-1.5 block text-xs font-semibold text-white/70">
                {t("onboarding.birth.dateLabel")}
              </label>
              <input
                type="date"
                max={today}
                {...register("birthDate")}
                style={{ colorScheme: "dark" }}
                className="text-cream focus:border-gold w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5
                  text-base focus:outline-none"
              />
              {isValidBirthDate(birthDate) && (
                <p className="text-gold-light mt-2.5 text-sm font-semibold">
                  {t("onboarding.birth.age", { age: getZodiac(birthDate).age })}
                </p>
              )}
              {errors.birthDate && <FieldError>{t("onboarding.errors.birthDate")}</FieldError>}
            </StepShell>
          )}

          {step === 3 && (
            <StepShell
              title={t("onboarding.interests.title")}
              subtitle={t("onboarding.interests.subtitle")}
            >
              <div className="flex flex-wrap gap-2.5">
                {INTERESTS.map((value) => (
                  <Chip
                    key={value}
                    active={interests.includes(value)}
                    onClick={() => toggleInterest(value)}
                  >
                    {t(`onboarding.interests.${value}`)}
                  </Chip>
                ))}
              </div>
              {errors.interests && <FieldError>{t("onboarding.errors.interests")}</FieldError>}
            </StepShell>
          )}

          {step === 4 && isValidBirthDate(birthDate) && (
            <RevealStep
              birthDate={birthDate}
              notifications={notifications}
              onToggleNotifications={() => setValue("notifications", !notifications)}
            />
          )}
        </div>
      </div>

      {/* sticky CTA */}
      <div className="flex-none pt-4">
        {step < TOTAL_STEPS ? (
          <Button type="button" className="w-full" onClick={goNext}>
            {step === 0 ? t("onboarding.welcome.cta") : t("onboarding.next")}
          </Button>
        ) : (
          <Button type="button" className="w-full" onClick={onSubmit} disabled={submit.isPending}>
            {submit.isPending ? t("onboarding.reveal.saving") : t("onboarding.reveal.cta")}
          </Button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ steps */

function WelcomeStep() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-8 scale-[1.9]">
        <CrystalOrb />
      </div>
      <h1 className="font-display text-cream text-4xl">{t("onboarding.welcome.title")}</h1>
      <p className="mt-3 max-w-65 text-sm leading-relaxed whitespace-pre-line text-white/70">
        {t("onboarding.welcome.tagline")}
      </p>
    </div>
  );
}

function RevealStep({
  birthDate,
  notifications,
  onToggleNotifications,
}: {
  birthDate: string;
  notifications: boolean;
  onToggleNotifications: () => void;
}) {
  const { t } = useTranslation();
  const { sign, animal } = getZodiac(birthDate);

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-sm font-medium text-white/60">{t("onboarding.reveal.title")}</p>
      <div
        className="border-gold/70 text-gold-light my-4 flex h-24 w-24 items-center justify-center rounded-full border-2
          text-5xl"
        style={{
          background: "radial-gradient(circle at 50% 35%, rgba(231,194,92,0.18), transparent 70%)",
        }}
      >
        {sign.glyph}
      </div>
      <h2 className="font-display text-cream text-3xl">{sign.label}</h2>
      <p className="mt-1.5 text-sm text-white/70">
        {animal.emoji} {t("onboarding.reveal.animal", { label: animal.label })}
      </p>

      <button
        type="button"
        onClick={onToggleNotifications}
        className="mt-8 flex w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5
          text-left"
      >
        <div className="flex-1">
          <div className="text-cream text-sm font-semibold">
            {t("onboarding.reveal.notifyTitle")}
          </div>
          <div className="text-xs text-white/55">{t("onboarding.reveal.notifySub")}</div>
        </div>
        <span
          className={cn(
            "relative h-6 w-10 flex-none rounded-full transition-colors",
            notifications ? "bg-gold" : "bg-white/20",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all",
              notifications ? "left-4.5" : "left-0.5",
            )}
          />
        </span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------ primitives */

function StepShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="font-display text-cream text-2xl">{title}</h1>
      <p className="mt-1 mb-6 text-sm text-white/60">{subtitle}</p>
      {children}
    </div>
  );
}

function OptionCard({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl border py-3 text-sm font-semibold transition-colors",
        active
          ? "border-gold bg-gold/15 text-gold-light"
          : "border-white/15 bg-white/5 text-white/70",
      )}
    >
      {children}
    </button>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
        active
          ? "border-gold bg-gold/15 text-gold-light"
          : "border-white/15 bg-white/5 text-white/70",
      )}
    >
      {children}
    </button>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <p className="text-danger mt-2 text-xs font-medium">{children}</p>;
}
