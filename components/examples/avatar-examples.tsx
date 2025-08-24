import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function AvatarExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Avatar Examples
      </Text>

      {/* Basic Avatar */}
      <View className="gap-4">
        <Text variant="h4">Basic Avatar</Text>
        <View className="flex-row gap-4">
          <Avatar alt="John Doe">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="Sarah Miller">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>SM</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="Anna Brown">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>AB</Text>
            </AvatarFallback>
          </Avatar>
        </View>
      </View>

      {/* Avatar Sizes */}
      <View className="gap-4">
        <Text variant="h4">Avatar Sizes</Text>
        <View className="flex-row items-center gap-4">
          <Avatar className="h-6 w-6" alt="John Doe">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=24&h=24&fit=crop&crop=face',
              }}
            />
            <AvatarFallback className="text-xs">
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="John Doe" className="h-8 w-8">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback className="text-xs">
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="John Doe" className="h-12 w-12">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="John Doe" className="h-16 w-16">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
              }}
            />
            <AvatarFallback className="text-lg">
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="John Doe" className="h-20 w-20">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
              }}
            />
            <AvatarFallback className="text-xl">
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
        </View>
      </View>

      {/* Avatar with Fallback */}
      <View className="gap-4">
        <Text variant="h4">Avatar with Fallback</Text>
        <View className="flex-row gap-4">
          <Avatar alt="John Doe">
            <AvatarImage source={{ uri: 'invalid-url' }} />
            <AvatarFallback>
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="Sarah Miller">
            <AvatarImage source={{ uri: '' }} />
            <AvatarFallback>
              <Text>SM</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="Anna Brown">
            <AvatarFallback>
              <Text>AB</Text>
            </AvatarFallback>
          </Avatar>
        </View>
      </View>

      {/* Avatar Shapes */}
      <View className="gap-4">
        <Text variant="h4">Avatar Shapes</Text>
        <View className="flex-row gap-4">
          <Avatar className="rounded-full" alt="John Doe">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar className="rounded-lg" alt="Sarah Miller">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>SM</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar className="rounded-md" alt="Anna Brown">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>AB</Text>
            </AvatarFallback>
          </Avatar>
        </View>
      </View>

      {/* Avatar Groups */}
      <View className="gap-4">
        <Text variant="h4">Avatar Groups</Text>
        <View className="flex-row gap-2">
          <Avatar className="h-8 w-8" alt="John Doe">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8" alt="Sarah Miller">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>SM</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8" alt="Anna Brown">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>AB</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8" alt="Rafael Fonseca">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
              }}
            />
            <AvatarFallback>
              <Text>RF</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="Rafael Fonseca" className="h-8 w-8 bg-muted">
            <AvatarFallback className="text-xs">
              <Text>+2</Text>
            </AvatarFallback>
          </Avatar>
        </View>
      </View>

      {/* Avatar with Status */}
      <View className="gap-4">
        <Text variant="h4">Avatar with Status</Text>
        <View className="flex-row gap-4">
          <View className="relative">
            <Avatar alt="John Doe">
              <AvatarImage
                source={{
                  uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
                }}
              />
              <AvatarFallback>
                <Text>JD</Text>
              </AvatarFallback>
            </Avatar>
            <View className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
          </View>
          <View className="relative">
            <Avatar alt="Sarah Miller">
              <AvatarImage
                source={{
                  uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
                }}
              />
              <AvatarFallback>
                <Text>SM</Text>
              </AvatarFallback>
            </Avatar>
            <View className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-yellow-500" />
          </View>
          <View className="relative">
            <Avatar alt="Anna Brown">
              <AvatarImage
                source={{
                  uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
                }}
              />
              <AvatarFallback>
                <Text>AB</Text>
              </AvatarFallback>
            </Avatar>
            <View className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-red-500" />
          </View>
        </View>
      </View>

      {/* Avatar Cards */}
      <View className="gap-4">
        <Text variant="h4">Avatar Cards</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
            <Avatar alt="John Doe">
              <AvatarImage
                source={{
                  uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
                }}
              />
              <AvatarFallback>
                <Text>JD</Text>
              </AvatarFallback>
            </Avatar>
            <View className="gap-1">
              <Text variant="small" className="font-medium">
                John Doe
              </Text>
              <Text variant="small" className="text-muted-foreground">
                john.doe@example.com
              </Text>
            </View>
          </View>
          <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
            <Avatar alt="Sarah Miller">
              <AvatarImage
                source={{
                  uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
                }}
              />
              <AvatarFallback>
                <Text>SM</Text>
              </AvatarFallback>
            </Avatar>
            <View className="gap-1">
              <Text variant="small" className="font-medium">
                Sarah Miller
              </Text>
              <Text variant="small" className="text-muted-foreground">
                sarah.miller@example.com
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Team Avatars */}
      <View className="gap-4">
        <Text variant="h4">Team Avatars</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Text variant="small" className="font-medium">
              Project Team:
            </Text>
            <View className="flex-row gap-1">
              <Avatar alt="John Doe" className="h-6 w-6">
                <AvatarImage
                  source={{
                    uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=24&h=24&fit=crop&crop=face',
                  }}
                />
                <AvatarFallback className="text-xs">
                  <Text>JD</Text>
                </AvatarFallback>
              </Avatar>
              <Avatar alt="Sarah Miller" className="h-6 w-6">
                <AvatarImage
                  source={{
                    uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=24&h=24&fit=crop&crop=face',
                  }}
                />
                <AvatarFallback className="text-xs">
                  <Text>SM</Text>
                </AvatarFallback>
              </Avatar>
              <Avatar alt="Anna Brown" className="h-6 w-6">
                <AvatarImage
                  source={{
                    uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=24&h=24&fit=crop&crop=face',
                  }}
                />
                <AvatarFallback className="text-xs">
                  <Text>AB</Text>
                </AvatarFallback>
              </Avatar>
              <Avatar alt="Rafael Fonseca" className="h-6 w-6 bg-muted">
                <AvatarFallback className="text-xs">
                  <Text>+5</Text>
                </AvatarFallback>
              </Avatar>
            </View>
          </View>
        </View>
      </View>

      {/* Custom Styled Avatars */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Avatars</Text>
        <View className="flex-row gap-4">
          <Avatar
            alt="John Doe"
            className="h-12 w-12 border-2 border-primary-foreground bg-primary">
            <AvatarFallback className="text-primary-foreground">
              <Text>JD</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar
            alt="Sarah Miller"
            className="h-12 w-12 border-2 border-secondary-foreground bg-secondary">
            <AvatarFallback className="text-secondary-foreground">
              <Text>SM</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar alt="Anna Brown" className="h-12 w-12 border-2 border-muted-foreground bg-muted">
            <AvatarFallback>
              <Text>AB</Text>
            </AvatarFallback>
          </Avatar>
          <Avatar
            alt="Rafael Fonseca"
            className="h-12 w-12 border-2 border-destructive-foreground bg-destructive">
            <AvatarFallback className="text-destructive-foreground">
              <Text>RF</Text>
            </AvatarFallback>
          </Avatar>
        </View>
      </View>
    </View>
  );
}
