import React from 'react';
import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('firebase/compat/app', () => ({
  default: { initializeApp: vi.fn() },
}));

describe('Component <App />', () => {
  it('should render itself', () => {
    render(<App />);
  });

  it('should render <Menu /> component inside', () => {
    render(<App />);
    expect(screen.getByText('Start Game')).toBeTruthy();
    expect(screen.getByText('Settings')).toBeTruthy();
    expect(screen.getByText('Scores')).toBeTruthy();
  });
});
