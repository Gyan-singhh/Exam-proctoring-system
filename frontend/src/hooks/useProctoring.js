import { useEffect } from "react";
import axios from "axios";
import { sendKeyViolation, sendTabViolation } from "../services/api.service";

export const useProctoring = ({ sessionId }) => {
  useEffect(() => {
    const handleVisibility = () => {
      sendTabViolation({
        sessionId,
        tab_status: document.hidden ? "tab_hidden" : "tab_visible",
      });
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [sessionId]);

  useEffect(() => {
    const handleKeyDown = async (e) => {
      try {
        sendKeyViolation({
          sessionId,
          key: e.key,
          ctrl: e.ctrlKey,
          alt: e.altKey,
          meta: e.metaKey,
        });
      } catch (error) {
        console.error("Key tracking error:", error);
      }
    };

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [sessionId]);
};
