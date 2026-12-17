import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RFQModal from '../components/RFQModal';
import ContactPage from '../pages/ContactPage';

describe('RFQ & Quote Forms — Happy Paths', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_FORM_ENDPOINT', 'https://script.google.com/macros/s/test-deploy/exec');
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, refId: 'MM-261217-ABCD' }),
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('Happy Path 1: RFQModal submits valid quote request, sends text/plain JSON, displays script refId & closes', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(<RFQModal isOpen={true} onClose={onClose} />);

    await user.type(screen.getByPlaceholderText('e.g. Rajesh Mukherjee'), 'Anirban Sen');
    await user.type(screen.getByPlaceholderText('e.g. Eastern Heavy Infra Ltd.'), 'Bengal Switchgear Pvt Ltd');
    await user.type(screen.getByPlaceholderText('name@company.com'), 'anirban@bengalswitchgear.in');
    await user.type(screen.getByPlaceholderText('+91 98300 XXXXX'), '+91 9830011223');
    await user.type(screen.getByPlaceholderText('e.g. M6 x 25mm Pan Head Phillips'), 'M6 x 25mm CSK');
    await user.type(screen.getByPlaceholderText('e.g. 25,000 pcs (Min. 5,000)'), '25,000 pcs');

    await user.click(screen.getByRole('button', { name: /Submit RFQ/i }));

    expect(await screen.findByText('Inquiry Registered Successfully')).toBeInTheDocument();
    expect(screen.getByText('Anirban Sen')).toBeInTheDocument();
    expect(screen.getByText('anirban@bengalswitchgear.in')).toBeInTheDocument();
    expect(screen.getByText('MM-261217-ABCD')).toBeInTheDocument();

    expect(global.fetch).toHaveBeenCalledWith(
      'https://script.google.com/macros/s/test-deploy/exec',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      })
    );

    await user.click(screen.getByRole('button', { name: /Close Window/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Happy Path 2: ContactPage submits full Technical RFQ and shows returned refId', async () => {
    const user = userEvent.setup();

    render(<ContactPage />);

    await user.click(screen.getByText('Drawing Quote'));
    await user.type(screen.getByLabelText(/Contact Representative/i), 'Suman Chatterjee');
    await user.type(screen.getByLabelText(/Corporate \/ Firm Entity/i), 'Eastern Appliances Ltd.');
    await user.type(screen.getByLabelText(/Official Email Address/i), 'suman@easternappliances.com');
    await user.type(screen.getByLabelText(/Direct Telephone \/ Mobile/i), '+91 9433293756');
    await user.selectOptions(screen.getByLabelText(/Product Line Category/i), 'rivets');
    await user.selectOptions(screen.getByLabelText(/Metallurgical Grade/i), 'copper');
    await user.type(screen.getByLabelText(/Product Dimensions \/ Standards/i), '3/16" dia x 1.5" long Dome Head');
    await user.type(screen.getByLabelText(/Estimated Volume \/ Quantity/i), '50,000 units');

    await user.click(screen.getByRole('button', { name: /Submit Technical RFQ/i }));

    expect(await screen.findByText('Inquiry Queued for Engineering Estimation')).toBeInTheDocument();
    expect(screen.getByText('MM-261217-ABCD')).toBeInTheDocument();
  });

  it('Happy Path 3: RFQModal renders nothing when closed and prefills initial props on first open', () => {
    const { container } = render(<RFQModal isOpen={false} onClose={() => {}} />);
    expect(container.firstChild).toBeNull();

    render(
      <RFQModal
        isOpen={true}
        onClose={() => {}}
        initialProduct="Solid Precision Rivets"
        initialCategory="rivets"
        initialMaterial="Copper"
      />
    );

    expect(screen.getByDisplayValue('Inquiry for: Solid Precision Rivets')).toBeInTheDocument();
    expect(screen.getByDisplayValue(/Industrial Rivets/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue(/Pure Copper/i)).toBeInTheDocument();
  });
});

describe('RFQ & Quote Forms — Adversarial Sequences Flagging Wrong Assumptions & Bugs', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_FORM_ENDPOINT', 'https://script.google.com/macros/s/test-deploy/exec');
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, refId: 'MM-261217-ABCD' }),
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('Flag 1 (Whitespace-only input bypass): ContactPage rejects spaces-only required fields', async () => {
    const user = userEvent.setup();
    render(<ContactPage />);

    await user.type(screen.getByLabelText(/Contact Representative/i), '   ');
    await user.type(screen.getByLabelText(/Corporate \/ Firm Entity/i), '   ');
    await user.type(screen.getByLabelText(/Official Email Address/i), 'test@example.com');
    await user.type(screen.getByLabelText(/Direct Telephone \/ Mobile/i), '   ');
    await user.type(screen.getByLabelText(/Product Dimensions \/ Standards/i), '   ');
    await user.type(screen.getByLabelText(/Estimated Volume \/ Quantity/i), '   ');

    await user.click(screen.getByRole('button', { name: /Submit Technical RFQ/i }));

    expect(screen.queryByText('Inquiry Queued for Engineering Estimation')).not.toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('Flag 2 (Stale state after close/reopen): RFQModal clears previous formData when closed and reopened', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<RFQModal isOpen={true} onClose={() => {}} />);

    await user.type(screen.getByPlaceholderText('e.g. Rajesh Mukherjee'), 'Rajesh Kumar');
    await user.type(screen.getByPlaceholderText('e.g. Eastern Heavy Infra Ltd.'), 'Kumar Motors');
    await user.type(screen.getByPlaceholderText('name@company.com'), 'rajesh@kumarmotors.com');
    await user.type(screen.getByPlaceholderText('+91 98300 XXXXX'), '9830011111');
    await user.type(screen.getByPlaceholderText('e.g. 25,000 pcs (Min. 5,000)'), '10,000 pcs');

    await user.click(screen.getByRole('button', { name: /Submit RFQ/i }));
    await screen.findByText('Inquiry Registered Successfully');
    await user.click(screen.getByRole('button', { name: /Close Window/i }));

    rerender(<RFQModal isOpen={false} onClose={() => {}} />);
    rerender(<RFQModal isOpen={true} onClose={() => {}} />);

    expect(screen.getByPlaceholderText('e.g. Rajesh Mukherjee')).toHaveValue('');
  });

  it('Flag 3 (Stale initial props on rerender): RFQModal syncs updated initialProduct/Category/Material when reopened', () => {
    const { rerender } = render(
      <RFQModal
        isOpen={false}
        onClose={() => {}}
        initialProduct=""
        initialCategory="screws"
        initialMaterial="Stainless Steel"
      />
    );

    rerender(
      <RFQModal
        isOpen={true}
        onClose={() => {}}
        initialProduct="Semi-Tubular Rivets"
        initialCategory="rivets"
        initialMaterial="Brass"
      />
    );

    expect(screen.getByPlaceholderText('e.g. M6 x 25mm Pan Head Phillips')).toHaveValue(
      'Inquiry for: Semi-Tubular Rivets'
    );
  });

  it('Flag 4 (Invalid phone/quantity & failed server response): rejects invalid input and preserves data on server failure', async () => {
    const user = userEvent.setup();
    render(<ContactPage />);

    await user.type(screen.getByLabelText(/Contact Representative/i), 'Amitava Roy');
    await user.type(screen.getByLabelText(/Corporate \/ Firm Entity/i), 'Roy Engineering');
    await user.type(screen.getByLabelText(/Official Email Address/i), 'amitava@royeng.in');
    await user.type(screen.getByLabelText(/Direct Telephone \/ Mobile/i), 'not-a-phone-number');
    await user.type(screen.getByLabelText(/Product Dimensions \/ Standards/i), 'M5 x 20mm');
    await user.type(screen.getByLabelText(/Estimated Volume \/ Quantity/i), '-500');

    await user.click(screen.getByRole('button', { name: /Submit Technical RFQ/i }));
    expect(screen.queryByText('Inquiry Queued for Engineering Estimation')).not.toBeInTheDocument();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ok: false, error: 'Sheet write failed. Email mmeworks10@gmail.com' }),
    });

    const phoneInput = screen.getByLabelText(/Direct Telephone \/ Mobile/i);
    const qtyInput = screen.getByLabelText(/Estimated Volume \/ Quantity/i);
    await user.clear(phoneInput);
    await user.type(phoneInput, '9830011223');
    await user.clear(qtyInput);
    await user.type(qtyInput, '5000');
    await user.click(screen.getByRole('button', { name: /Submit Technical RFQ/i }));

    expect(await screen.findByText(/Sheet write failed\. Email mmeworks10@gmail\.com/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Contact Representative/i)).toHaveValue('Amitava Roy');
  });
});
