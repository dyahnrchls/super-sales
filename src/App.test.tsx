import { render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the hero inside the main landmark', () => {
  render(<App />);
  const main = within(screen.getByRole('main'));

  expect(
    main.getByRole('heading', { level: 1, name: /field sales software for humans/i })
  ).toBeInTheDocument();
  expect(main.getByRole('button', { name: /book a demo/i })).toBeInTheDocument();
  expect(main.getByRole('img', { name: 'catalog' })).toBeInTheDocument();
});
