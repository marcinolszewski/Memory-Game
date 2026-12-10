import React from 'react';
import { render, screen } from '@testing-library/react';
import Settings from './Settings';
import SettingsContextProvider from './../../context/SettingsContext';

const renderSettings = () =>
  render(
    <SettingsContextProvider>
      <Settings showMenu={() => {}} />
    </SettingsContextProvider>
  );

describe('Component <Settings />', () => {
  it('should render itself', () => {
    renderSettings();
  });

  it('renders settings buttons', () => {
    renderSettings();
    expect(screen.getAllByRole('button')).toHaveLength(6);
  });

  it('renders default values', () => {
    renderSettings();
    expect(screen.getByText('Player')).toBeTruthy();
  });
});
