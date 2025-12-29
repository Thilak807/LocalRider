
import MyButton from '@/components/button';
import OtpBox from '@/components/otpBox';
import Step1Personal from '@/components/screens/step1Personal';
import Step3Documents from '@/components/screens/step2Documents';
import Step2Vehicle from '@/components/screens/step2Vehicle';
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ToastAndroid, KeyboardAvoidingView, Platform } from 'react-native';
import StepIndicator from '@/components/stepIndicator';
import useOtpVerification from '@/hooks/useOtpVerification';
import api from "@/services/api";
import { validateRegistration } from '@/utils/validation';

const BecomeRider = () => {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState<any>({
    fullName: '',
    email: '',
    address: '',
    phone: '',
    vehicleType: '',
    vehicleNumber: '',
    experience: '',
    panCard: null,
    aadhaarCard: null
  });

  // Call the hook once and monitor authentication state
  const riderOtpHook = useOtpVerification();

  useEffect(() => {
    if (riderOtpHook.isAuthenticated && riderOtpHook.phoneNumber) {
      setForm((prev: any) => ({
        ...prev,
        phone: riderOtpHook.phoneNumber,
      }));
    }
  }, [riderOtpHook.isAuthenticated, riderOtpHook.phoneNumber]);

  const submit = async () => {
    // client-side validation
    const { valid, errors } = validateRegistration(form);
    if (!valid) {
      const firstField = Object.keys(errors)[0];
      const msg = errors[firstField];
      if (Platform.OS === 'web') {
        // simple web alert
        // eslint-disable-next-line no-alert
        alert(msg);
      } else {
        ToastAndroid.show(msg, ToastAndroid.SHORT);
      }
      return;
    }

    const data = new FormData();
    Object.keys(form).forEach((key) => {
      const val = form[key];

      if (val && val.uri) {
        data.append(key, {
          uri: val.uri,
          name: `${key}.jpg`,
          type: "image/jpeg",
        } as any);
      } else {
        data.append(key, val);
      }
    });

    try {
      await api.post("/riders/applications", data);
      // clear draft on success (web only)
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.removeItem('riderFormDraft');
        }
      } catch (e) {
        // ignore
      }
      if (Platform.OS === 'web') {
        // eslint-disable-next-line no-alert
        alert('Application submitted successfully');
      } else {
        ToastAndroid.show('Application submitted successfully', ToastAndroid.SHORT);
      }
      setStep(4);
    } catch (err) {
      console.log('submit error', err);
      if (Platform.OS === 'web') {
        // eslint-disable-next-line no-alert
        alert('Submission failed. Try again.');
      } else {
        ToastAndroid.show('Submission failed. Try again.', ToastAndroid.SHORT);
      }
    }
  };

  // load draft from localStorage (web) on mount
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem('riderFormDraft');
        if (raw) {
          const parsed = JSON.parse(raw);
          setForm((prev: any) => ({ ...prev, ...parsed }));
        }
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // persist draft on form change (web)
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const copy = { ...form };
        // remove binary blobs if any
        Object.keys(copy).forEach((k) => {
          const v = copy[k];
          if (v && typeof v === 'object' && 'uri' in v) {
            // store only uri placeholder
            copy[k] = { uri: v.uri };
          }
        });
        window.localStorage.setItem('riderFormDraft', JSON.stringify(copy));
      }
    } catch (e) {
      // ignore
    }
  }, [form]);

  return (
    <KeyboardAvoidingView>
      <ScrollView contentContainerStyle={{ backgroundColor: "white", padding: 20, borderRadius: 10 }}>
        <StepIndicator step={step} />

        {step === 1 && (
          <>
            <Step1Personal
              form={form}
              setForm={setForm}
            />
            {!riderOtpHook.isAuthenticated && <OtpBox otpHook={riderOtpHook} />}
          </>
        )}

        {step === 2 && <Step2Vehicle form={form} setForm={setForm} />}

        {step === 3 && <Step3Documents form={form} setForm={setForm} />}

        {step === 4 && (
          <Text style={{ fontSize: 22, textAlign: "center", marginTop: 40 }}>
            Application Submitted Successfully!
          </Text>
        )}

        {step < 4 && (
          <View style={{ marginTop: 20 }}>
            {step > 1 && <MyButton title="Previous" onPress={() => setStep(step - 1)} backgroundColor='#7DA7D9' />}

            {step < 3 && (
              <MyButton
                title="Next"
                onPress={() => setStep(step + 1)}
                disabled={step === 1 && !riderOtpHook.isAuthenticated}
                backgroundColor='#8EC6A3'
              />
            )}

            {step === 3 && <MyButton title="Submit Application" onPress={submit} backgroundColor='#63B28D' />}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default BecomeRider;

