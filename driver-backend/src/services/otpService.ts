type OtpRecord = { code: string; expiresAt: number };

const store = new Map<string, OtpRecord>();

function generateOtp() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export const otpService = {
  sendOtp(phone: string) {
    const code = generateOtp();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    store.set(phone, { code, expiresAt });
    // In prod: integrate Twilio or other provider to actually send
    console.log(`[OTP] send ${phone} => ${code}`);
    return code;
  },

  verifyOtp(phone: string, code: string) {
    const rec = store.get(phone);
    if (!rec) return false;
    if (rec.expiresAt < Date.now()) return false;
    if (rec.code !== code) return false;
    store.delete(phone);
    return true;
  }
};
