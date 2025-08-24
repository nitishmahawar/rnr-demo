import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  type Option,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function SelectExamples() {
  const [country, setCountry] = React.useState<Option | undefined>();
  const [language, setLanguage] = React.useState<Option>({ value: 'en', label: 'English' });
  const [timezone, setTimezone] = React.useState<Option | undefined>();
  const [priority, setPriority] = React.useState<Option | undefined>();
  const [category, setCategory] = React.useState<Option | undefined>();
  const [size, setSize] = React.useState<Option | undefined>();
  const [role, setRole] = React.useState<Option | undefined>();

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Select Examples
      </Text>

      {/* Basic Select */}
      <View className="gap-4">
        <Text variant="h4">Basic Select</Text>
        <View className="gap-2">
          <Text variant="small" className="text-muted-foreground">
            Choose a country
          </Text>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger>
              <SelectValue placeholder="Select a country..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us" label="United States">
                United States
              </SelectItem>
              <SelectItem value="ca" label="Canada">
                Canada
              </SelectItem>
              <SelectItem value="uk" label="United Kingdom">
                United Kingdom
              </SelectItem>
              <SelectItem value="de" label="Germany">
                Germany
              </SelectItem>
              <SelectItem value="fr" label="France">
                France
              </SelectItem>
              <SelectItem value="jp" label="Japan">
                Japan
              </SelectItem>
              <SelectItem value="au" label="Australia">
                Australia
              </SelectItem>
            </SelectContent>
          </Select>
        </View>
      </View>

      {/* Select with Icons */}
      <View className="gap-4">
        <Text variant="h4">Select with Icons</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text variant="small" className="text-muted-foreground">
              Preferred Language
            </Text>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en" label="English">
                  🇺🇸 English
                </SelectItem>
                <SelectItem value="es" label="Spanish">
                  🇪🇸 Spanish
                </SelectItem>
                <SelectItem value="fr" label="French">
                  🇫🇷 French
                </SelectItem>
                <SelectItem value="de" label="German">
                  🇩🇪 German
                </SelectItem>
                <SelectItem value="it" label="Italian">
                  🇮🇹 Italian
                </SelectItem>
                <SelectItem value="pt" label="Portuguese">
                  🇵🇹 Portuguese
                </SelectItem>
                <SelectItem value="ja" label="Japanese">
                  🇯🇵 Japanese
                </SelectItem>
                <SelectItem value="ko" label="Korean">
                  🇰🇷 Korean
                </SelectItem>
              </SelectContent>
            </Select>
          </View>
        </View>
      </View>

      {/* Select Sizes */}
      <View className="gap-4">
        <Text variant="h4">Select Sizes</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text variant="small" className="text-muted-foreground">
              Small Select
            </Text>
            <Select value={size} onValueChange={setSize}>
              <SelectTrigger size="sm">
                <SelectValue placeholder="Small size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="xs" label="Extra Small">
                  Extra Small
                </SelectItem>
                <SelectItem value="sm" label="Small">
                  Small
                </SelectItem>
                <SelectItem value="md" label="Medium">
                  Medium
                </SelectItem>
                <SelectItem value="lg" label="Large">
                  Large
                </SelectItem>
                <SelectItem value="xl" label="Extra Large">
                  Extra Large
                </SelectItem>
              </SelectContent>
            </Select>
          </View>
        </View>
      </View>

      {/* Priority Select */}
      <View className="gap-4">
        <Text variant="h4">Priority Selection</Text>
        <View className="gap-2">
          <Text variant="small" className="text-muted-foreground">
            Task Priority
          </Text>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger>
              <SelectValue placeholder="Set priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low" label="Low Priority">
                🔵 Low Priority
              </SelectItem>
              <SelectItem value="medium" label="Medium Priority">
                🟡 Medium Priority
              </SelectItem>
              <SelectItem value="high" label="High Priority">
                🔴 High Priority
              </SelectItem>
              <SelectItem value="urgent" label="Urgent">
                🚨 Urgent
              </SelectItem>
            </SelectContent>
          </Select>
        </View>
      </View>

      {/* Category Selection */}
      <View className="gap-4">
        <Text variant="h4">Category Selection</Text>
        <View className="gap-2">
          <Text variant="small" className="text-muted-foreground">
            Choose Category
          </Text>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bug" label="Bug Report">
                🐛 Bug Report
              </SelectItem>
              <SelectItem value="feature" label="Feature Request">
                ✨ Feature Request
              </SelectItem>
              <SelectItem value="improvement" label="Improvement">
                🔧 Improvement
              </SelectItem>
              <SelectItem value="documentation" label="Documentation">
                📚 Documentation
              </SelectItem>
              <SelectItem value="question" label="Question">
                ❓ Question
              </SelectItem>
              <SelectItem value="other" label="Other">
                📝 Other
              </SelectItem>
            </SelectContent>
          </Select>
        </View>
      </View>

      {/* Timezone Selection */}
      <View className="gap-4">
        <Text variant="h4">Timezone Selection</Text>
        <View className="gap-2">
          <Text variant="small" className="text-muted-foreground">
            Your Timezone
          </Text>
          <Select value={timezone} onValueChange={setTimezone}>
            <SelectTrigger>
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="utc" label="UTC">
                UTC (Coordinated Universal Time)
              </SelectItem>
              <SelectItem value="est" label="EST">
                EST (Eastern Standard Time)
              </SelectItem>
              <SelectItem value="cst" label="CST">
                CST (Central Standard Time)
              </SelectItem>
              <SelectItem value="mst" label="MST">
                MST (Mountain Standard Time)
              </SelectItem>
              <SelectItem value="pst" label="PST">
                PST (Pacific Standard Time)
              </SelectItem>
              <SelectItem value="cet" label="CET">
                CET (Central European Time)
              </SelectItem>
              <SelectItem value="jst" label="JST">
                JST (Japan Standard Time)
              </SelectItem>
              <SelectItem value="ist" label="IST">
                IST (India Standard Time)
              </SelectItem>
            </SelectContent>
          </Select>
        </View>
      </View>

      {/* User Role Selection */}
      <View className="gap-4">
        <Text variant="h4">User Role Selection</Text>
        <View className="gap-2">
          <Text variant="small" className="text-muted-foreground">
            Assign Role
          </Text>
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger>
              <SelectValue placeholder="Select user role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin" label="Administrator">
                👑 Administrator
              </SelectItem>
              <SelectItem value="editor" label="Editor">
                ✏️ Editor
              </SelectItem>
              <SelectItem value="author" label="Author">
                📝 Author
              </SelectItem>
              <SelectItem value="contributor" label="Contributor">
                🤝 Contributor
              </SelectItem>
              <SelectItem value="viewer" label="Viewer">
                👀 Viewer
              </SelectItem>
              <SelectItem value="guest" label="Guest">
                🚪 Guest
              </SelectItem>
            </SelectContent>
          </Select>
        </View>
      </View>

      {/* Settings Form */}
      <View className="gap-4">
        <Text variant="h4">Settings Form</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            User Preferences
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <Text variant="small" className="text-muted-foreground">
                Language
              </Text>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger>
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en" label="English">
                    English
                  </SelectItem>
                  <SelectItem value="es" label="Español">
                    Español
                  </SelectItem>
                  <SelectItem value="fr" label="Français">
                    Français
                  </SelectItem>
                  <SelectItem value="de" label="Deutsch">
                    Deutsch
                  </SelectItem>
                  <SelectItem value="it" label="Italiano">
                    Italiano
                  </SelectItem>
                </SelectContent>
              </Select>
            </View>

            <View className="gap-2">
              <Text variant="small" className="text-muted-foreground">
                Timezone
              </Text>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger>
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc" label="UTC">
                    UTC
                  </SelectItem>
                  <SelectItem value="est" label="EST">
                    EST (UTC-5)
                  </SelectItem>
                  <SelectItem value="pst" label="PST">
                    PST (UTC-8)
                  </SelectItem>
                  <SelectItem value="cet" label="CET">
                    CET (UTC+1)
                  </SelectItem>
                  <SelectItem value="jst" label="JST">
                    JST (UTC+9)
                  </SelectItem>
                </SelectContent>
              </Select>
            </View>

            <View className="gap-2">
              <Text variant="small" className="text-muted-foreground">
                Country
              </Text>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us" label="United States">
                    🇺🇸 United States
                  </SelectItem>
                  <SelectItem value="ca" label="Canada">
                    🇨🇦 Canada
                  </SelectItem>
                  <SelectItem value="uk" label="United Kingdom">
                    🇬🇧 United Kingdom
                  </SelectItem>
                  <SelectItem value="de" label="Germany">
                    🇩🇪 Germany
                  </SelectItem>
                  <SelectItem value="fr" label="France">
                    🇫🇷 France
                  </SelectItem>
                </SelectContent>
              </Select>
            </View>
          </View>
        </View>
      </View>

      {/* Disabled Select */}
      <View className="gap-4">
        <Text variant="h4">Disabled State</Text>
        <View className="gap-2">
          <Text variant="small" className="text-muted-foreground">
            Disabled Select
          </Text>
          <Select value={undefined} disabled>
            <SelectTrigger>
              <SelectValue placeholder="This select is disabled" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="option1" label="Option 1">
                Option 1
              </SelectItem>
              <SelectItem value="option2" label="Option 2">
                Option 2
              </SelectItem>
              <SelectItem value="option3" label="Option 3">
                Option 3
              </SelectItem>
            </SelectContent>
          </Select>
        </View>
      </View>
    </View>
  );
}
