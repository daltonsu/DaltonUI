import { Link } from "react-router-dom";
export function Brand({ caption = "DESIGN SYSTEM" }: { caption?: string }) {
  return (
    <Link to="/" className="brand" aria-label="DaltonUI 首页">
      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        width="32"
        height="32"
        alt=""
      />
      <span>
        <strong>
          DaltonUI<span className="brand-dot">.</span>
        </strong>
        <small>{caption}</small>
      </span>
    </Link>
  );
}
