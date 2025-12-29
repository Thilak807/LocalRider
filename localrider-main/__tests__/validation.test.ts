import { validateRegistration } from '@/utils/validation';

describe('validateRegistration', () => {
  it('returns errors for missing required fields', () => {
    const form = {
      fullName: '',
      phone: '',
      email: '',
      vehicleType: '',
      vehicleNumber: '',
      panCard: null,
      aadhaarCard: null,
    } as any;

    const res = validateRegistration(form);
    expect(res.valid).toBe(false);
    expect(res.errors.fullName).toBeDefined();
    expect(res.errors.phone).toBeDefined();
    expect(res.errors.vehicleType).toBeDefined();
    expect(res.errors.vehicleNumber).toBeDefined();
    expect(res.errors.panCard).toBeDefined();
    expect(res.errors.aadhaarCard).toBeDefined();
  });

  it('accepts a valid form', () => {
    const form = {
      fullName: 'Alice',
      phone: '+1234567890',
      email: 'a@b.com',
      vehicleType: 'bike',
      vehicleNumber: 'XYZ123',
      panCard: { uri: 'file://pan.jpg' },
      aadhaarCard: { uri: 'file://aadhaar.jpg' },
    } as any;

    const res = validateRegistration(form);
    expect(res.valid).toBe(true);
    expect(Object.keys(res.errors).length).toBe(0);
  });
});
