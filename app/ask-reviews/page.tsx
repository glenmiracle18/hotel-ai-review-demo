import { AskReviewsInterface } from './components/AskReviewsInterface';
import { Navigation } from '../components/Navigation';

export default function AskReviewsPage() {
  return (
    <div className="relative">
      <Navigation />
      <AskReviewsInterface />
    </div>
  );
}