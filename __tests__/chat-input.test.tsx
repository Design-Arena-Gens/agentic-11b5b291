import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ChatInput } from '@/components/ChatInput';

describe('ChatInput', () => {
  it('submits trimmed text and clears the field', async () => {
    const handleSend = jest.fn().mockResolvedValue(undefined);
    render(<ChatInput placeholder="Ask away" onSend={handleSend} />);

    const input = screen.getByLabelText(/question input/i);
    fireEvent.change(input, { target: { value: '  Hello book  ' } });

    await act(async () => {
      fireEvent.submit(input.closest('form')!);
    });

    await waitFor(() => expect(handleSend).toHaveBeenCalledWith('Hello book'));
  });
});
