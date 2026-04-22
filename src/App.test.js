import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio hero headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getAllByText(/your name/i).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /view projects/i }).length).toBeGreaterThan(0);
});
