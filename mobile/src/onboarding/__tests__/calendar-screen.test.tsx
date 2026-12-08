import { render, screen } from '@testing-library/react-native';

import Calendar from '../../app/calendar';
import { CALENDAR_KEPT, CALENDAR_NEVER_KEPT } from '../content';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), replace: jest.fn(), canGoBack: jest.fn() },
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View };
});

test('shows both calendar sources and their status', async () => {
  await render(<Calendar />);
  expect(screen.getByText('Your calendar')).toBeTruthy();
  expect(screen.getByText('Calendar file (.ics)')).toBeTruthy();
  expect(screen.getByText('Not imported')).toBeTruthy();
  expect(screen.getByText('Google Calendar')).toBeTruthy();
  expect(screen.getByText('Later')).toBeTruthy();
});

test('says what is kept and what is never kept', async () => {
  await render(<Calendar />);
  expect(screen.getByText('What we keep')).toBeTruthy();
  for (const item of CALENDAR_KEPT) expect(screen.getByText(item)).toBeTruthy();
  expect(screen.getByText('What we never keep')).toBeTruthy();
  for (const item of CALENDAR_NEVER_KEPT) expect(screen.getByText(item)).toBeTruthy();
});

test('the import button is there but not available yet', async () => {
  await render(<Calendar />);
  expect(screen.getByRole('button', { name: 'Import .ics file' })).toBeDisabled();
  expect(screen.getByText('Coming soon.')).toBeTruthy();
});
