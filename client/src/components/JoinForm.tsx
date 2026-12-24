import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";

type JoinValues = {
  fullName: string;
  studentId: string;
  department: string;
  year: string;
};

const initialValues: JoinValues = { fullName: "", studentId: "", department: "", year: "" };

export default function JoinForm() {
  const { language } = useLanguage();
  const [values, setValues] = useState<JoinValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const joinMutation = trpc.join.submit.useMutation({
    onSuccess: () => {
      setValues(initialValues);
      setSubmitted(true);
      toast.success(language === "am" ? "የመቀላቀል ጥያቄዎ ተልኳል።" : language === "om" ? "Gaaffiin miseensummaa kee ergameera." : "Your membership request has been sent.");
    },
    onError: (error) => toast.error(error.message || (language === "om" ? "Gaaffii kee erguu hin dandeenye." : "We could not send your request.")),
  });

  const update = (field: keyof JoinValues, value: string) => {
    setSubmitted(false);
    setValues((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    joinMutation.mutate(values);
  };

  const amharic = language === "am";
  const oromo = language === "om";
  const arabic = language === "ar";
  const t = (en: string, am: string, om: string, ar?: string) => amharic ? am : oromo ? om : arabic ? (ar ?? en) : en;
  return (
    <div className="join-form-wrap" id="join-form">
      <div className="join-form-heading">
        <span className="section-kicker">{t("Student membership", "የተማሪ ማህበር", "Miseensummaa barattootaa", "عضوية الطلاب")} <span /></span>
        <h3>{t("Join the jema.", "ከጀማው ጋር ይቀላቀሉ።", "Jama'aa waliin makami.", "انضم إلى الجماعة.")}</h3>
        <p>{t("Share a few details and our team will welcome you into the community.", "መረጃዎን ያስገቡ፤ ቡድናችን ያነጋግርዎታል።", "Odeeffannoo muraasa guuti; gareen keenya hawaasatti si simata.", "شاركنا بعض التفاصيل وسيرحب بك فريقنا في المجتمع.")}</p>
      </div>
      {submitted ? (
        <div className="join-success" role="status">
          <CheckCircle2 size={24} />
          <div><strong>{t("You are on the list.", "እንኳን ደህና መጡ።", "Tarree keessa jirta.", "أنت في القائمة.")}</strong><span>{t("The admin team will review your request and contact you.", "ጥያቄዎ በአስተዳደሩ ይገመገማል።", "Gareen bulchiinsaa gaaffii kee ilaalee si qunnama.", "سيقوم فريق الإدارة بمراجعة طلبك والتواصل معك.")}</span></div>
        </div>
      ) : (
        <form className="join-form" onSubmit={submit}>
          <label>{t("Full name", "ሙሉ ስም", "Maqaa guutuu", "الاسم الكامل")}<input value={values.fullName} onChange={(event) => update("fullName", event.target.value)} placeholder={t("Enter your name", "ሙሉ ስምዎን ያስገቡ", "Maqaa kee galchi", "أدخل اسمك")} autoComplete="name" required /></label>
          <label>{t("Student ID", "የተማሪ መለያ", "Eenyummaa barataa", "الرقم الجامعي")}<input value={values.studentId} onChange={(event) => update("studentId", event.target.value)} placeholder={t("Enter your student ID", "የተማሪ መለያዎን ያስገቡ", "Lakkoofsa eenyummaa barataa galchi", "أدخل رقمك الجامعي")} autoComplete="off" required /></label>
          <label>{t("Department", "ዲፓርትመንት", "Kutaa barnootaa", "القسم")}<input value={values.department} onChange={(event) => update("department", event.target.value)} placeholder={t("Enter your department", "ዲፓርትመንትዎን ያስገቡ", "Kutaa barnootaa kee galchi", "أدخل قسمك")} required /></label>
          <label>{t("Year", "ዓመት", "Waggaa barnootaa", "السنة الدراسية")}<input value={values.year} onChange={(event) => update("year", event.target.value)} placeholder={t("For example, 2nd year", "ለምሳሌ 2ኛ ዓመት", "Fakkeenyaaf, waggaa 2ffaa", "مثال: السنة الثانية")} required /></label>
          <button className="join-submit-button" type="submit" disabled={joinMutation.isPending}>{joinMutation.isPending ? t("Sending…", "በመላክ ላይ…", "Ergaa jira…", "جارٍ الإرسال…") : t("Send join request", "የመቀላቀል ጥያቄ ላክ", "Gaaffii miseensummaa ergi", "إرسال طلب الانضمام")} {joinMutation.isPending ? <Send size={16} /> : <ArrowUpRight size={16} />}</button>
        </form>
      )}
    </div>
  );
}
