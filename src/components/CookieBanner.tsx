import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-consent");
    if (!accepted) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handle = (val: string) => {
    localStorage.setItem("cookie-consent", val);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 glass-card rounded-xl p-5 border border-border/50"
        >
          <p className="text-sm text-muted-foreground mb-4">{t("cookie", "message")}</p>
          <div className="flex gap-2">
            <Button size="sm" variant="gradient" onClick={() => handle("accepted")}>
              {t("cookie", "accept")}
            </Button>
            <Button size="sm" variant="outline" onClick={() => handle("declined")}>
              {t("cookie", "decline")}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
