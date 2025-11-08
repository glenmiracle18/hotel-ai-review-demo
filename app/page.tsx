import { ReviewAnalyzer } from './components/ReviewAnalyzer';
import { Navigation } from './components/Navigation';

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      <ReviewAnalyzer />
    </div>
  );
}
