import { useEffect, useState } from 'react';

export function BootIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div className="boot-intro" aria-hidden="true">
      <div className="boot-intro__mark">ER</div>
      <div className="boot-intro__line" />
      <div className="boot-intro__label">PORTFOLIO ARCHIVE</div>
    </div>
  );
}
