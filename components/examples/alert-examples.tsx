import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react-native';

export function AlertExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Alert Examples
      </Text>

      {/* Success Alert */}
      <View className="gap-4">
        <Text variant="h4">Success Alert</Text>
        <Alert icon={CheckCircle} iconClassName="text-green-600">
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>
            Your changes have been saved successfully. The data has been updated and synchronized
            across all your devices.
          </AlertDescription>
        </Alert>
      </View>

      {/* Error Alert */}
      <View className="gap-4">
        <Text variant="h4">Error Alert</Text>
        <Alert icon={XCircle} variant="destructive" iconClassName="text-red-600">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Something went wrong while processing your request. Please try again or contact support
            if the problem persists.
          </AlertDescription>
        </Alert>
      </View>

      {/* Warning Alert */}
      <View className="gap-4">
        <Text variant="h4">Warning Alert</Text>
        <Alert icon={AlertTriangle} iconClassName="text-yellow-600">
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>
            Your session will expire in 5 minutes. Please save your work to avoid losing any unsaved
            changes.
          </AlertDescription>
        </Alert>
      </View>

      {/* Info Alert */}
      <View className="gap-4">
        <Text variant="h4">Info Alert</Text>
        <Alert icon={Info} iconClassName="text-blue-600">
          <AlertTitle>Information</AlertTitle>
          <AlertDescription>
            A new version of the app is available. Update now to get the latest features and
            security improvements.
          </AlertDescription>
        </Alert>
      </View>

      {/* Custom Styled Alerts */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Alerts</Text>
        <View className="gap-4">
          <Alert
            icon={Info}
            iconClassName="text-purple-600"
            className="border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950">
            <AlertTitle className="text-purple-900 dark:text-purple-100">
              Custom Purple Alert
            </AlertTitle>
            <AlertDescription className="text-purple-800 dark:text-purple-200">
              This alert has been customized with purple colors to match your brand theme.
            </AlertDescription>
          </Alert>

          <Alert
            icon={AlertTriangle}
            iconClassName="text-orange-600"
            className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
            <AlertTitle className="text-orange-900 dark:text-orange-100">
              Maintenance Notice
            </AlertTitle>
            <AlertDescription className="text-orange-800 dark:text-orange-200">
              Scheduled maintenance will occur tonight from 2:00 AM to 4:00 AM. Some features may be
              temporarily unavailable.
            </AlertDescription>
          </Alert>
        </View>
      </View>

      {/* Alert with Action */}
      <View className="gap-4">
        <Text variant="h4">Alert with Actions</Text>
        <View className="gap-4">
          <Alert icon={CheckCircle} iconClassName="text-green-600">
            <AlertTitle>Profile Updated</AlertTitle>
            <AlertDescription>
              Your profile information has been successfully updated. You can now enjoy the new
              features available to your account.
            </AlertDescription>
          </Alert>

          <Alert icon={XCircle} variant="destructive" iconClassName="text-red-600">
            <AlertTitle>Payment Failed</AlertTitle>
            <AlertDescription>
              We couldn't process your payment. Please check your payment method and try again, or
              contact your bank for assistance.
            </AlertDescription>
          </Alert>
        </View>
      </View>
    </View>
  );
}
