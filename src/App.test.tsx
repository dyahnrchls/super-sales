import { fireEvent, render, screen, within } from '@testing-library/react';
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

test('opens the mobile menu and closes it with the button or Escape', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: /open main menu/i });
  const menu = document.getElementById('navbar-sticky');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(menu).toHaveClass('hidden');

  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(menu).not.toHaveClass('hidden');

  fireEvent.click(toggle);
  expect(menu).toHaveClass('hidden');

  fireEvent.click(toggle);
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(menu).toHaveClass('hidden');
  expect(toggle).toHaveFocus();
});
