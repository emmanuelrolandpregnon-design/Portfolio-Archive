import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function NotFound() {
  return (
    <div className="page not-found">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Button as={Link} to="/">Back home</Button>
    </div>
  );
}
