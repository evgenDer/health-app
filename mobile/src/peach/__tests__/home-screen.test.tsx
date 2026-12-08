import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import Home from '../../app/index';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), back: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View };
});

test('with no data Peach is curious and the import button opens health data', async () => {
  await render(<Home preview={false} />);
  expect(screen.getByText('Peach is curious')).toBeTruthy();
  await fireEvent.press(screen.getByText('Import data'));
  expect(router.push).toHaveBeenCalledWith('/health-data');
});

test('dev preview switches moods and labels sample values', async () => {
  await render(<Home preview />);
  await fireEvent.press(screen.getByText('sleepy'));
  expect(screen.getByText('Peach noticed')).toBeTruthy();
  expect(screen.getByText(/sample values/)).toBeTruthy();
});

test('each mood shows its own Peach pose', async () => {
  await render(<Home preview />);
  expect(screen.getByTestId('peach-pose-curious')).toBeTruthy();
  for (const mood of ['happy', 'calm', 'sleepy', 'worried'] as const) {
    await fireEvent.press(screen.getByText(mood));
    expect(screen.getByTestId(`peach-pose-${mood}`)).toBeTruthy();
  }
});

test('the Me tab opens the Me screen', async () => {
  await render(<Home preview={false} />);
  await fireEvent.press(screen.getByLabelText('Me'));
  expect(router.push).toHaveBeenCalledWith('/me');
});
