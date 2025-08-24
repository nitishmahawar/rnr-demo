import { Progress } from '@/components/ui/progress';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function ProgressExamples() {
  const [progress1, setProgress1] = React.useState(0);
  const [progress2, setProgress2] = React.useState(25);
  const [progress3, setProgress3] = React.useState(50);
  const [progress4, setProgress4] = React.useState(75);
  const [progress5, setProgress5] = React.useState(100);

  // Simulate progress animation
  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress1((prev) => (prev < 100 ? prev + 1 : 0));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Progress Examples
      </Text>

      {/* Basic Progress */}
      <View className="gap-4">
        <Text variant="h4">Basic Progress</Text>
        <View className="gap-2">
          <Text className="text-sm font-medium">Progress: {progress1}%</Text>
          <Progress value={progress1} />
        </View>
      </View>

      {/* Progress Values */}
      <View className="gap-4">
        <Text variant="h4">Progress Values</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium">0% Complete</Text>
            <Progress value={0} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">25% Complete</Text>
            <Progress value={25} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">50% Complete</Text>
            <Progress value={50} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">75% Complete</Text>
            <Progress value={75} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">100% Complete</Text>
            <Progress value={100} />
          </View>
        </View>
      </View>

      {/* Interactive Progress */}
      <View className="gap-4">
        <Text variant="h4">Interactive Progress</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium">File Upload: {progress2}%</Text>
            <Progress value={progress2} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">Video Processing: {progress3}%</Text>
            <Progress value={progress3} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">Data Sync: {progress4}%</Text>
            <Progress value={progress4} />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">App Update: {progress5}%</Text>
            <Progress value={progress5} />
          </View>
        </View>
      </View>

      {/* Progress with Custom Styling */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Progress</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium">Success Progress</Text>
            <Progress value={80} className="bg-green-100" indicatorClassName="bg-green-500" />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">Warning Progress</Text>
            <Progress value={60} className="bg-yellow-100" indicatorClassName="bg-yellow-500" />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">Error Progress</Text>
            <Progress value={30} className="bg-red-100" indicatorClassName="bg-red-500" />
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium">Info Progress</Text>
            <Progress value={90} className="bg-blue-100" indicatorClassName="bg-blue-500" />
          </View>
        </View>
      </View>

      {/* File Upload Progress */}
      <View className="gap-4">
        <Text variant="h4">File Upload Progress</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Uploading Files
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium">document.pdf</Text>
                <Text className="text-sm text-muted-foreground">2.4 MB</Text>
              </View>
              <Progress value={85} />
              <Text className="text-xs text-muted-foreground">85% uploaded</Text>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium">presentation.pptx</Text>
                <Text className="text-sm text-muted-foreground">5.1 MB</Text>
              </View>
              <Progress value={42} />
              <Text className="text-xs text-muted-foreground">42% uploaded</Text>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium">image.jpg</Text>
                <Text className="text-sm text-muted-foreground">1.2 MB</Text>
              </View>
              <Progress value={100} />
              <Text className="text-xs text-muted-foreground">Complete</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Task Completion Progress */}
      <View className="gap-4">
        <Text variant="h4">Task Completion</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Project Progress
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Design Phase</Text>
                <Text className="text-sm text-muted-foreground">8/8 tasks</Text>
              </View>
              <Progress value={100} />
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Development</Text>
                <Text className="text-sm text-muted-foreground">12/15 tasks</Text>
              </View>
              <Progress value={80} />
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Testing</Text>
                <Text className="text-sm text-muted-foreground">3/10 tasks</Text>
              </View>
              <Progress value={30} />
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Deployment</Text>
                <Text className="text-sm text-muted-foreground">0/5 tasks</Text>
              </View>
              <Progress value={0} />
            </View>
          </View>

          <View className="mt-4 border-t border-border pt-4">
            <View className="mb-2 flex-row items-center justify-between">
              <Text className="font-medium">Overall Progress</Text>
              <Text className="text-sm text-muted-foreground">23/38 tasks</Text>
            </View>
            <Progress value={61} />
            <Text className="mt-1 text-xs text-muted-foreground">61% complete</Text>
          </View>
        </View>
      </View>

      {/* Loading States */}
      <View className="gap-4">
        <Text variant="h4">Loading States</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            System Status
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">CPU Usage</Text>
                <Text className="text-sm text-muted-foreground">67%</Text>
              </View>
              <Progress value={67} indicatorClassName="bg-orange-500" />
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Memory Usage</Text>
                <Text className="text-sm text-muted-foreground">84%</Text>
              </View>
              <Progress value={84} indicatorClassName="bg-red-500" />
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Disk Space</Text>
                <Text className="text-sm text-muted-foreground">23%</Text>
              </View>
              <Progress value={23} indicatorClassName="bg-green-500" />
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-medium">Network</Text>
                <Text className="text-sm text-muted-foreground">45%</Text>
              </View>
              <Progress value={45} indicatorClassName="bg-blue-500" />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
