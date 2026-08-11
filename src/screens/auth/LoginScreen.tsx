import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView, ImageBackground, StatusBar, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types/auth';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { authApi } from '../../services/authApi';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Colors } from '../../constants/Colors';
import { Theme } from '../../constants/Theme';

export default function LoginScreen() {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('sbo');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validation Error', 'Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      const data = await authApi.login(email, password);
      const token = data.token || data.access_token || (data.data && data.data.token);
      
      if (!token) {
        throw new Error('Authentication failed: No token received from server.');
      }

      const userData = data.user || (data.data && data.data.user) || {
        name: 'Staff Member',
        email: email,
      };

      const backendRole = userData.role || (data.data && data.data.role);
      
      if (!selectedRole) {
        throw new Error('Please select a role before logging in.');
      }
      
      if (backendRole && backendRole.toLowerCase() !== selectedRole.toLowerCase()) {
        throw new Error(`Access Denied: Your account is registered as '${backendRole.toUpperCase()}', but you tried to login through the '${selectedRole.toUpperCase()}' portal. Please select your correct role above.`);
      }

      login(selectedRole, token, userData);
    } catch (error: any) {
      console.log('Login Error:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Login failed. Please check your credentials and try again.';
      Alert.alert('Authentication Failed', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const roles: { label: string; value: UserRole }[] = [
    { label: 'SBO', value: 'sbo' },
    { label: 'DIVISION', value: 'division' },
    { label: 'RANGER', value: 'ranger' },
    { label: 'STAFF', value: 'staff' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} bounces={false} showsVerticalScrollIndicator={false}>

          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1000&auto=format&fit=crop' }}
            style={styles.headerImage}
          >
            <View style={styles.headerGradient}>
              <View style={styles.logoContainer}>
                <View style={styles.iconWrapper}>
                  <Image
                    source={require('../../../assets/icon.png')}
                    style={styles.logo}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.titleWrapper}>
                  <Text style={styles.headerTitle}>SARANDA FOREST</Text>
                  <Text style={styles.headerSubtitle}>Official Administration</Text>
                </View>
              </View>
            </View>
          </ImageBackground>

          <View style={styles.contentContainer}>
            <View style={styles.authHeader}>
              <Text style={styles.title}>Secure Authorization</Text>
              <View style={styles.subtitleRow}>
                <Icon name="shield-outline" size={16} color={Colors.authTextSecondary} />
                <Text style={styles.subtitle}>Authentication required for access.</Text>
              </View>
            </View>

            <View style={styles.formContainer}>
              <Text style={styles.label}>Authorization Level</Text>
              <View style={styles.rolesGrid}>
                {roles.map((role) => (
                  <TouchableOpacity
                    key={role.value}
                    style={[styles.roleCard, selectedRole === role.value && styles.roleCardActive]}
                    onPress={() => setSelectedRole(role.value)}
                  >
                    <Text style={[styles.roleText, selectedRole === role.value && styles.roleTextActive]}>
                      {role.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Input
                label="Official ID / Email"
                variant="dark"
                placeholder="e.g. SRD-2024-8842"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                icon={<Icon name="badge-account-outline" size={22} color={Colors.authBackground} />}
              />

              <View style={styles.labelRow}>
                <Text style={styles.label}>Security Passkey</Text>
                <TouchableOpacity>
                  <Text style={styles.forgotText}>Forgot?</Text>
                </TouchableOpacity>
              </View>
              
              <Input
                variant="dark"
                placeholder="........"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                icon={<Icon name="key-outline" size={22} color={Colors.authBackground} />}
                rightIcon={<Icon name={showPassword ? "eye-off" : "eye"} size={22} color={Colors.placeholder} />}
                onRightIconPress={() => setShowPassword(!showPassword)}
              />

              <Button 
                title="ESTABLISH CONNECTION"
                variant="secondary"
                size="large"
                onPress={handleLogin}
                loading={loading}
                icon={<Icon name="login" size={20} color={Colors.authBackground} style={{ marginRight: 10 }} />}
                style={styles.loginButton}
              />
            </View>

            <View style={styles.footer}>
              <View style={styles.systemStatus}>
                <View style={styles.statusDot} />
                <Text style={styles.footerText}>SYSTEM: ONLINE</Text>
              </View>
              <Text style={styles.footerVersion}>v2.4.0-SECURE</Text>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.authBackground,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerImage: {
    height: 260,
    width: '100%',
    justifyContent: 'flex-end',
  },
  headerGradient: {
    padding: Theme.spacing.l,
    paddingBottom: Theme.spacing.l,
    backgroundColor: 'rgba(22, 24, 22, 0.6)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 52,
    height: 52,
    backgroundColor: Colors.authCardActiveBg,
    borderRadius: Theme.borderRadius.l,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.m,
  },
  logo: {
    width: 32,
    height: 32,
    tintColor: Colors.authPrimary,
  },
  titleWrapper: {
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: Theme.typography.sizes.xxl,
    fontWeight: '700',
    color: Colors.authPrimary,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: Theme.typography.sizes.m,
    color: Colors.authTextPrimary,
    marginTop: 2,
    fontFamily: Theme.typography.fontFamily.mono,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: Colors.authBackground,
    padding: Theme.spacing.l,
  },
  authHeader: {
    marginBottom: Theme.spacing.xl,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: Colors.authTextPrimary,
    marginBottom: Theme.spacing.s,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: Theme.typography.sizes.m,
    color: Colors.authTextSecondary,
    marginLeft: Theme.spacing.s,
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.authLabel,
    marginBottom: 10,
    fontFamily: Theme.typography.fontFamily.mono,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: Theme.spacing.m,
  },
  forgotText: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.authPrimary,
    fontFamily: Theme.typography.fontFamily.mono,
  },
  rolesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: Theme.spacing.l,
  },
  roleCard: {
    width: '48%',
    backgroundColor: Colors.authCardBg,
    borderRadius: Theme.borderRadius.s,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.authBorder,
  },
  roleCardActive: {
    backgroundColor: Colors.authCardActiveBg,
    borderColor: Colors.authTextMuted,
  },
  roleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#868C86',
    fontFamily: Theme.typography.fontFamily.mono,
    letterSpacing: 1,
  },
  roleTextActive: {
    color: Colors.authPrimary,
  },
  loginButton: {
    marginTop: Theme.spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 64,
    borderTopWidth: 1,
    borderTopColor: Colors.authBorder,
    paddingTop: Theme.spacing.l,
  },
  systemStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.authPrimary,
    marginRight: Theme.spacing.s,
  },
  footerText: {
    color: Colors.authTextPrimary,
    fontSize: Theme.typography.sizes.xs,
    fontFamily: Theme.typography.fontFamily.mono,
    letterSpacing: 1,
  },
  footerVersion: {
    color: Colors.authTextMuted,
    fontSize: Theme.typography.sizes.xs,
    fontFamily: Theme.typography.fontFamily.mono,
    letterSpacing: 1,
  },
});
