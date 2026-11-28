import { useEffect, useRef, useState } from "react";

// Image jab tak load na ho, loading circle dikhata hai (slow internet par)
export default function SmartImg({ src, alt = "", className = "", fallback }) {
  const [cur, setCur] = useState(src);
  const [ok, setOk] = useState(false);
  const ref = useRef(null);
  useEffect(() => { setCur(src); setOk(false); }, [src]);
  useEffect(() => { if (ref.current && ref.current.complete && ref.current.naturalWidth) setOk(true); }, [cur]);
  const onError = () => { if (fallback && cur !== fallback) setCur(fallback); else setOk(true); };
  return (
    <span className={"simg " + className + (ok ? " ok" : "")}>
      {!ok && <span className="spinner" />}
      <img ref={ref} src={cur} alt={alt} onLoad={() => setOk(true)} onError={onError} />
    </span>
  );
}
