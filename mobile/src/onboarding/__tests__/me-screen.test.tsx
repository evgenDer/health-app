import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import { getAreas, putAreas } from '../../api/client';
import Me from '../../app/me';
import { AreasProvider } from '../AreasContext';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), back: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View };
});
jest.mock('../../api/client', () => ({ getAreas: jest.fn(), putAreas: jest.fn() }));

const renderMe = () =>
  render(
    <AreasProvider>
      <Me />
    </AreasProvider>,
  );

beforeEach(() => jest.clearAllMocks());

test('lists my data sources with their status, each opening its screen', async () => {
  jest.mocked(getAreas).mockResolvedValue([]);
  await renderMe();
  expect(screen.getByText('Not connected')).toBeTruthy();
  expect(screen.getByText('Not imported')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Calendar' }));
  expect(router.push).toHaveBeenCalledWith('/calendar');
  await fireEvent.press(screen.getByRole('button', { name: 'Apple Health' }));
  expect(router.push).toHaveBeenCalledWith('/health-data');
});

test('shows the areas saved on the server', async () => {
  jest.mocked(getAreas).mockResolvedValue(['sleep']);
  await renderMe();
  expect(await screen.findByText('Saved')).toBeTruthy();
  expect(screen.getByRole('checkbox', { name: 'Sleep' })).toBeChecked();
  expect(screen.getByRole('checkbox', { name: 'Work' })).not.toBeChecked();
});

test('changing an area saves the whole list to the server', async () => {
  jest.mocked(getAreas).mockResolvedValue(['sleep']);
  jest.mocked(putAreas).mockResolvedValue(['sleep', 'work']);
  await renderMe();
  await screen.findByText('Saved');
  await fireEvent.press(screen.getByRole('checkbox', { name: 'Work' }));
  expect(putAreas).toHaveBeenCalledWith(['sleep', 'work']);
  expect(await screen.findByText('Saved')).toBeTruthy();
  expect(screen.getByRole('checkbox', { name: 'Work' })).toBeChecked();
});

test('says so when the server cannot be reached', async () => {
  jest.mocked(getAreas).mockRejectedValue(new Error('network'));
  await renderMe();
  expect(await screen.findByText("Not saved: can't reach the server")).toBeTruthy();
});

test('a failed save is not shown as saved', async () => {
  jest.mocked(getAreas).mockResolvedValue([]);
  jest.mocked(putAreas).mockRejectedValue(new Error('500'));
  await renderMe();
  await screen.findByText('Saved');
  await fireEvent.press(screen.getByRole('checkbox', { name: 'Sleep' }));
  expect(await screen.findByText("Not saved: can't reach the server")).toBeTruthy();
});
