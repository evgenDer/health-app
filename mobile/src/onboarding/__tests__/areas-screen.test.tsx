import { fireEvent, render, screen } from '@testing-library/react-native';

import Areas from '../../app/areas';
import { AreasProvider } from '../AreasContext';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), back: jest.fn() } }));

test('picking areas updates the continue button', async () => {
  await render(
    <AreasProvider>
      <Areas />
    </AreasProvider>,
  );
  expect(screen.getByText('Continue  →')).toBeTruthy();

  await fireEvent.press(screen.getByLabelText('Sleep'));
  await fireEvent.press(screen.getByLabelText('Training'));
  expect(screen.getByText('Continue with 2  →')).toBeTruthy();

  await fireEvent.press(screen.getByLabelText('Sleep'));
  expect(screen.getByText('Continue with 1  →')).toBeTruthy();
});
