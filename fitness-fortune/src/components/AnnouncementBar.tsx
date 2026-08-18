import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

export function AnnouncementBar() {
  return (
    <div className="relative z-[45] bg-accent">
      <div className="container-page flex h-9 items-center justify-center gap-2 text-center">
        <p className="truncate font-heading text-[11px] font-semibold uppercase tracking-wider text-white sm:text-xs">
          {siteConfig.hours.display} · Book your free trial session today —{' '}
          <Link to="/free-trial" className="underline underline-offset-2">
            Reserve now
          </Link>
        </p>
      </div>
    </div>
  );
}
