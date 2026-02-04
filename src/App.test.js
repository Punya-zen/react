import { render, screen } from '@testing-library/react';
import App from './App';

test('renders About Us section', () => {
  render(<App />);
  const aboutText = screen.getByText(/About Us/i);
  expect(aboutText).toBeInTheDocument();
});

