import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function RadioGroupExamples() {
  const [plan, setPlan] = React.useState<string>('basic');
  const [payment, setPayment] = React.useState<string>('card');
  const [shipping, setShipping] = React.useState<string>('standard');
  const [theme, setTheme] = React.useState<string>('light');
  const [notification, setNotification] = React.useState<string>('email');
  const [frequency, setFrequency] = React.useState<string>('weekly');

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Radio Group Examples
      </Text>

      {/* Basic Radio Group */}
      <View className="gap-4">
        <Text variant="h4">Basic Radio Group</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            Choose your subscription plan
          </Text>
          <RadioGroup value={plan} onValueChange={setPlan}>
            <View className="gap-2">
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="basic" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Basic Plan
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    $9.99/month - Perfect for individuals
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="pro" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Pro Plan
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    $19.99/month - Great for teams
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="enterprise" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Enterprise Plan
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    $49.99/month - Best for organizations
                  </Text>
                </View>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Payment Method */}
      <View className="gap-4">
        <Text variant="h4">Payment Method</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            Select your preferred payment method
          </Text>
          <RadioGroup value={payment} onValueChange={setPayment}>
            <View className="gap-3">
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-4">
                <RadioGroupItem value="card" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Credit/Debit Card
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    Pay with Visa, Mastercard, or American Express
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-4">
                <RadioGroupItem value="paypal" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    PayPal
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    Secure payment through PayPal
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-4">
                <RadioGroupItem value="bank" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Bank Transfer
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    Direct bank transfer (2-3 business days)
                  </Text>
                </View>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Shipping Options */}
      <View className="gap-4">
        <Text variant="h4">Shipping Options</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            Choose your delivery speed
          </Text>
          <RadioGroup value={shipping} onValueChange={setShipping}>
            <View className="gap-2">
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="standard" />
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text variant="small" className="font-medium">
                      Standard Shipping
                    </Text>
                    <Text variant="small" className="text-muted-foreground">
                      Free
                    </Text>
                  </View>
                  <Text variant="small" className="text-muted-foreground">
                    5-7 business days
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="express" />
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text variant="small" className="font-medium">
                      Express Shipping
                    </Text>
                    <Text variant="small" className="text-muted-foreground">
                      $9.99
                    </Text>
                  </View>
                  <Text variant="small" className="text-muted-foreground">
                    2-3 business days
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="overnight" />
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text variant="small" className="font-medium">
                      Overnight Shipping
                    </Text>
                    <Text variant="small" className="text-muted-foreground">
                      $24.99
                    </Text>
                  </View>
                  <Text variant="small" className="text-muted-foreground">
                    Next business day
                  </Text>
                </View>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Theme Selection */}
      <View className="gap-4">
        <Text variant="h4">Theme Selection</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            Choose your preferred theme
          </Text>
          <RadioGroup value={theme} onValueChange={setTheme}>
            <View className="flex-row gap-4">
              <View className="flex-row items-center gap-2 rounded-lg border border-border p-3">
                <RadioGroupItem value="light" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Light
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-2 rounded-lg border border-border p-3">
                <RadioGroupItem value="dark" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Dark
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-2 rounded-lg border border-border p-3">
                <RadioGroupItem value="auto" />
                <View className="flex-1">
                  <Text variant="small" className="font-medium">
                    Auto
                  </Text>
                </View>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Notification Preferences */}
      <View className="gap-4">
        <Text variant="h4">Notification Preferences</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            How would you like to receive notifications?
          </Text>
          <RadioGroup value={notification} onValueChange={setNotification}>
            <View className="gap-2">
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="email" />
                <Text variant="small">📧 Email notifications</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="sms" />
                <Text variant="small">📱 SMS notifications</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="push" />
                <Text variant="small">🔔 Push notifications</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="none" />
                <Text variant="small">🚫 No notifications</Text>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Report Frequency */}
      <View className="gap-4">
        <Text variant="h4">Report Frequency</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            How often would you like to receive reports?
          </Text>
          <RadioGroup value={frequency} onValueChange={setFrequency}>
            <View className="gap-2">
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="daily" />
                <Text variant="small">Daily</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="weekly" />
                <Text variant="small">Weekly</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="monthly" />
                <Text variant="small">Monthly</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <RadioGroupItem value="quarterly" />
                <Text variant="small">Quarterly</Text>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Survey Question */}
      <View className="gap-4">
        <Text variant="h4">Customer Satisfaction</Text>
        <View className="gap-3">
          <Text variant="small" className="text-muted-foreground">
            How satisfied are you with our service?
          </Text>
          <RadioGroup value="" onValueChange={() => {}}>
            <View className="flex-row gap-2">
              <View className="flex-row items-center gap-1">
                <RadioGroupItem value="1" />
                <Text variant="small">1</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <RadioGroupItem value="2" />
                <Text variant="small">2</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <RadioGroupItem value="3" />
                <Text variant="small">3</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <RadioGroupItem value="4" />
                <Text variant="small">4</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <RadioGroupItem value="5" />
                <Text variant="small">5</Text>
              </View>
            </View>
          </RadioGroup>
        </View>
      </View>

      {/* Settings Form */}
      <View className="gap-4">
        <Text variant="h4">Settings Form</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Account Preferences
          </Text>

          <View className="gap-4">
            <View className="gap-3">
              <Text variant="small" className="text-muted-foreground">
                Privacy Settings
              </Text>
              <RadioGroup value="public" onValueChange={() => {}}>
                <View className="gap-2">
                  <View className="flex-row items-center gap-3">
                    <RadioGroupItem value="public" />
                    <View>
                      <Text variant="small" className="font-medium">
                        Public Profile
                      </Text>
                      <Text variant="small" className="text-muted-foreground">
                        Anyone can see your profile
                      </Text>
                    </View>
                  </View>
                  <View className="flex-row items-center gap-3">
                    <RadioGroupItem value="private" />
                    <View>
                      <Text variant="small" className="font-medium">
                        Private Profile
                      </Text>
                      <Text variant="small" className="text-muted-foreground">
                        Only approved connections can see your profile
                      </Text>
                    </View>
                  </View>
                </View>
              </RadioGroup>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
