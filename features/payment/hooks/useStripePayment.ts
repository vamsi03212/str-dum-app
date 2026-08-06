import { useState } from 'react';
import { useStripe } from '@stripe/stripe-react-native';
import { API } from '@/core/url';

export const useStripePayment = () => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Triggers the Stripe payment flow for a given booking.
   * @param bookingId The ID of the created booking.
   * @returns A promise resolving to the status of the payment.
   */
  const processPayment = async (bookingId: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      // 1. Call backend to create a Stripe PaymentIntent for the booking amount
      const response = await API.post('/payment/create-payment-intent', { bookingId });
      
      if (!response.data || !response.data.success) {
        throw new Error(response.data?.message || 'Failed to initialize payment intent.');
      }

      const { clientSecret, ephemeralKey, customer } = response.data;

      // 2. Initialize Stripe Payment Sheet with custom themes matching Stryk design standards
      const { error: initError } = await initPaymentSheet({
        merchantDisplayName: 'Stryk',
        customerId: customer,
        customerEphemeralKeySecret: ephemeralKey,
        paymentIntentClientSecret: clientSecret,
        allowsDelayedPaymentMethods: false,
        style: 'alwaysLight',
        appearance: {
          colors: {
            primary: '#0B0B0B',
            background: '#FFFFFF',
            componentBackground: '#F7F4F2',
            componentBorder: '#E5E5E5',
            placeholderText: '#6B6B6B',
          },
          shapes: {
            borderRadius: 12,
          },
        },
      });

      if (initError) {
        throw new Error(initError.message);
      }

      // 3. Present Stripe Payment Sheet UI to the user
      const { error: presentError } = await presentPaymentSheet();

      if (presentError) {
        if (presentError.code === 'Canceled') {
          return { success: false, error: 'Payment was cancelled by the user.' };
        }
        throw new Error(presentError.message);
      }

      // 4. Securely notify backend of successful payment instantly (zero-latency fail-safe)
      try {
        console.log(`[STRIPE_PAYMENT_HOOK]: Direct confirmation request sent for booking ${bookingId}`);
        await API.post('/payment/confirm-payment-intent', { bookingId });
      } catch (confirmErr) {
        console.error('[STRIPE_PAYMENT_DIRECT_CONFIRMATION_FAIL]:', confirmErr);
        // We do not throw or fail the payment flow here because the webhook is still listening as a robust fallback!
      }

      return { success: true };
    } catch (err: any) {
      console.error('[STRIPE_PAYMENT_HOOK_ERROR]:', err);
      return {
        success: false,
        error: err.message || 'An unexpected error occurred during payment processing.',
      };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    processPayment,
    isLoading,
  };
};
