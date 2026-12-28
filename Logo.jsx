import React, { useEffect, useRef, useState } from 'react';
import logoUrl from './assets/af-logo.png';

/* لوگوی AF بال‌دار — همان فایل اصلی لوگوی کاربر (web/src/assets/af-logo.png).
   با ماسک رنگ می‌گیرد تا در تم روشن سیاه، در تم تیره سفید و در فوتر با افکت نئون دیده شود. */
export function AfLogo({ className = '' }) {
  const mask = {
    aspectRatio: '1053 / 339',
    backgroundColor: 'currentColor',
    WebkitMaskImage: `url(${logoUrl})`,
    maskImage: `url(${logoUrl})`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };
  return <span className={'af-logo' + (className ? ' ' + className : '')} role="img" aria-label="لوگوی AF" style={mask} />;
}

/* فوتر همه صفحات و صفحه ورود: لوگوی تپنده با رنگ‌های نئونی قرمز/سبز/نارنجی */
export function AppFooter() {
  return (
    <div className="af-footer">
      <AfLogo className="af-footer-logo" />
      <span className="af-credit">ساخته شده با ❤️ توسط علی چوپانی فردشربیانی</span>
    </div>
  );
}

/* صفحه خوش‌آمدگویی پس از ورود موفق */
export function WelcomeScreen({ onDone, duration = 3000 }) {
  const [out, setOut] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), duration - 450);
    const t2 = setTimeout(() => doneRef.current?.(), duration);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [duration]);
  return (
    <div className={'welcome' + (out ? ' out' : '')} role="status" aria-live="polite">
      <span className="welcome-glow" aria-hidden="true" />
      <AfLogo className="welcome-logo" />
      <div className="welcome-text">خوش آمدید به سامانه</div>
    </div>
  );
}
