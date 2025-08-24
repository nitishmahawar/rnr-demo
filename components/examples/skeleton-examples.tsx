import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function SkeletonExamples() {
  return (
    <View className="gap-4 p-4">
      <Text variant="h3">Skeleton Examples</Text>

      {/* Basic Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Basic Skeleton</Text>
        <View className="gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </View>
      </View>

      {/* Card Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Card Skeleton</Text>
        <View className="gap-3 rounded-lg border border-border p-4">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
          <View className="flex-row gap-2">
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-8 w-16" />
          </View>
        </View>
      </View>

      {/* Profile Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Profile Skeleton</Text>
        <View className="gap-4">
          <View className="flex-row gap-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <View className="flex-1 gap-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/2" />
            </View>
          </View>
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </View>
      </View>

      {/* List Skeleton */}
      <View className="gap-4">
        <Text variant="h4">List Skeleton</Text>
        <View className="gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <View key={i} className="flex-row gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <View className="flex-1 gap-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-1/2" />
              </View>
              <Skeleton className="h-8 w-16" />
            </View>
          ))}
        </View>
      </View>

      {/* Article Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Article Skeleton</Text>
        <View className="gap-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-32 w-full rounded-lg" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
        </View>
      </View>

      {/* Dashboard Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Dashboard Skeleton</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <Skeleton className="h-24 flex-1 rounded-lg" />
            <Skeleton className="h-24 flex-1 rounded-lg" />
            <Skeleton className="h-24 flex-1 rounded-lg" />
          </View>
          <View className="gap-4">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-32 w-full rounded-lg" />
          </View>
        </View>
      </View>

      {/* Comment Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Comment Skeleton</Text>
        <View className="gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <View key={i} className="gap-3">
              <View className="flex-row gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <View className="flex-1 gap-1">
                  <Skeleton className="h-3 w-1/4" />
                  <Skeleton className="h-3 w-1/6" />
                </View>
              </View>
              <View className="gap-2 pl-11">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
                <Skeleton className="h-3 w-3/5" />
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Table Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Table Skeleton</Text>
        <View className="gap-2">
          <View className="flex-row gap-4 p-3">
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-16" />
          </View>
          {Array.from({ length: 4 }).map((_, i) => (
            <View key={i} className="flex-row gap-4 p-3">
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-8 w-16 rounded" />
            </View>
          ))}
        </View>
      </View>

      {/* Form Skeleton */}
      <View className="gap-4">
        <Text variant="h4">Form Skeleton</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Skeleton className="h-6 w-1/3" />
          <View className="gap-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-10 w-full rounded" />
          </View>
          <View className="gap-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-10 w-full rounded" />
          </View>
          <View className="gap-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-24 w-full rounded" />
          </View>
          <Skeleton className="h-10 w-24 rounded" />
        </View>
      </View>
    </View>
  );
}
