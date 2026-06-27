import { Link } from 'react-router-dom';
import { ROUTES, TEST_IDS } from '@/shared/config';

export function HomePage() {
  return (
    <main data-testid={TEST_IDS.homePage}>
      <ul className="space-y-3">
        <li>
          <Link to={ROUTES.jotai} className="text-blue-600 hover:underline">
            Jotai Todo
          </Link>
        </li>
        <li>
          <Link to={ROUTES.zustand} className="text-blue-600 hover:underline">
            Zustand Todo
          </Link>
        </li>
        <li>
          <Link to={ROUTES.mobx} className="text-blue-600 hover:underline">
            MobX Todo
          </Link>
        </li>
      </ul>
    </main>
  );
}
