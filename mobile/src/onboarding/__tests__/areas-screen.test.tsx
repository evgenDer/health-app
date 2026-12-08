import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import Areas from '../../app/areas';
import { AreasProvider } from '../AreasContext';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), replace: jest.fn(), canGoBack: jest.fn() },
}));
jest.mock('../../api/client', () => ({
  getAreas: jest.fn().mockResolvedValue([]),
  putAreas: jest.fn().mockResolvedValue([]),
}));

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

test('Back goes Home when there is no screen to go back to', async () => {
  jest.mocked(router.canGoBack).mockReturnValue(false);
  await render(
    <AreasProvider>
      <Areas />
    </AreasProvider>,
  );
  await fireEvent.press(screen.getByText('‹ Back'));
  expect(router.back).not.toHaveBeenCalled();
  expect(router.replace).toHaveBeenCalledWith('/');
});
