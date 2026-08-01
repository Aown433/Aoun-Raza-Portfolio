import { useEffect, useState } from "react";

/**
 * Cycles through an array of strings with a typewriter effect.
 * @param {string[]} words
 * @param {{typingSpeed?: number, deletingSpeed?: number, pauseTime?: number}} options
 */
export function useTypingEffect(
  words,
  { typingSpeed = 80, deletingSpeed = 40, pauseTime = 1600 } = {}
) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!words || words.length === 0) return;
    const current = words[index % words.length];

    if (!deleting && subIndex === current.length) {
      const timeout = setTimeout(() => setDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (deleting ? -1 : 1));
      },
      deleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pauseTime]);

  useEffect(() => {
    if (!words || words.length === 0) return;
    setText(words[index % words.length].substring(0, subIndex));
  }, [subIndex, index, words]);

  return text;
}
