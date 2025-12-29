
import AnimatedBackground from "@/components/animatedBackground";
import BecomeRider from "@/components/becomeRider";
import { View, Text, TouchableOpacity } from "react-native";
import React from "react";

const RegisterRider = () => {
  const [hasDraft, setHasDraft] = React.useState(false);

  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem('riderFormDraft');
        setHasDraft(!!raw);
      }
    } catch (e) {
      setHasDraft(false);
    }
  }, []);

  const clearDraft = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem('riderFormDraft');
        setHasDraft(false);
        // reload to ensure the form is blank
        window.location.reload();
      }
    } catch (e) {
      // ignore
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <AnimatedBackground />
      {hasDraft && (
        <View style={{ backgroundColor: '#FFFBE6', padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <Text style={{ fontWeight: '600', marginBottom: 6 }}>A saved registration draft was found.</Text>
          <Text style={{ color: '#555', marginBottom: 8 }}>You can continue where you left off or clear the draft to start again.</Text>
          <TouchableOpacity onPress={clearDraft} style={{ padding: 8 }}>
            <Text style={{ color: '#007AFF' }}>Clear draft</Text>
          </TouchableOpacity>
        </View>
      )}
      <BecomeRider autoFocusFirst={true} />
    </View>
  );
};

export default RegisterRider;
