import { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePreferences } from '@/features/preferences';

/** Reads text aloud with the device's built-in voice (Hindi or English). Hidden when unsupported. */
export function ListenButton({ text }: { text: string }) {
  const { t, language: lang } = usePreferences();
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => { setSupported('speechSynthesis' in window); return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }; }, []);
  if (!supported) return null;
  function toggle() {
    const synth = window.speechSynthesis;
    if (speaking) { synth.cancel(); setSpeaking(false); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'; u.rate = 0.9;
    u.onend = u.onerror = () => setSpeaking(false);
    setSpeaking(true); synth.speak(u);
  }
  return <Button variant="outline" size="sm" onClick={toggle} aria-pressed={speaking}>{speaking ? <Square /> : <Volume2 />}{speaking ? t('stopListen') : t('listen')}</Button>;
}
