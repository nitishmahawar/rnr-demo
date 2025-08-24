import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function CheckboxExamples() {
  const [basicChecked, setBasicChecked] = React.useState(false);
  const [notificationsChecked, setNotificationsChecked] = React.useState(true);
  const [emailChecked, setEmailChecked] = React.useState(false);
  const [preferencesChecked, setPreferencesChecked] = React.useState(true);
  const [checkedState, setCheckedState] = React.useState(true);
  const [uncheckedState, setUncheckedState] = React.useState(false);
  const [disabledUnchecked, setDisabledUnchecked] = React.useState(false);
  const [disabledChecked, setDisabledChecked] = React.useState(true);
  const [blueTheme, setBlueTheme] = React.useState(false);
  const [greenTheme, setGreenTheme] = React.useState(false);
  const [purpleTheme, setPurpleTheme] = React.useState(false);
  const [interests, setInterests] = React.useState({
    technology: true,
    design: false,
    business: true,
    marketing: false,
    finance: false,
  });
  const [termsAccepted, setTermsAccepted] = React.useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = React.useState(false);
  const [requiredField, setRequiredField] = React.useState(true);
  const [task1, setTask1] = React.useState(true);
  const [task2, setTask2] = React.useState(true);
  const [task3, setTask3] = React.useState(false);
  const [task4, setTask4] = React.useState(false);
  const [task5, setTask5] = React.useState(false);
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Checkbox Examples
      </Text>

      {/* Basic Checkbox */}
      <View className="gap-4">
        <Text variant="h4">Basic Checkbox</Text>
        <View className="flex-row items-center gap-3">
          <Checkbox checked={basicChecked} onCheckedChange={setBasicChecked} />
          <Label>Accept terms and conditions</Label>
        </View>
      </View>

      {/* Checkbox with Label */}
      <View className="gap-4">
        <Text variant="h4">Checkbox with Label</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Checkbox checked={notificationsChecked} onCheckedChange={setNotificationsChecked} />
            <Label>Enable notifications</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox checked={emailChecked} onCheckedChange={setEmailChecked} />
            <Label>Send email updates</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox checked={preferencesChecked} onCheckedChange={setPreferencesChecked} />
            <Label>Remember my preferences</Label>
          </View>
        </View>
      </View>

      {/* Checkbox States */}
      <View className="gap-4">
        <Text variant="h4">Checkbox States</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Checkbox checked={checkedState} onCheckedChange={setCheckedState} />
            <Label>Checked state</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox checked={uncheckedState} onCheckedChange={setUncheckedState} />
            <Label>Unchecked state</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox checked={disabledUnchecked} onCheckedChange={setDisabledUnchecked} disabled />
            <Label className="text-muted-foreground">Disabled unchecked</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox checked={disabledChecked} onCheckedChange={setDisabledChecked} disabled />
            <Label className="text-muted-foreground">Disabled checked</Label>
          </View>
        </View>
      </View>

      {/* Custom Styled Checkboxes */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Checkboxes</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Checkbox
              checked={blueTheme}
              onCheckedChange={setBlueTheme}
              className="border-blue-500 data-[checked]:bg-blue-500"
              checkedClassName="bg-blue-500"
            />
            <Label>Blue theme checkbox</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox
              checked={greenTheme}
              onCheckedChange={setGreenTheme}
              className="border-green-500 data-[checked]:bg-green-500"
              checkedClassName="bg-green-500"
            />
            <Label>Green theme checkbox</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox
              checked={purpleTheme}
              onCheckedChange={setPurpleTheme}
              className="border-purple-500 data-[checked]:bg-purple-500"
              checkedClassName="bg-purple-500"
            />
            <Label>Purple theme checkbox</Label>
          </View>
        </View>
      </View>

      {/* Checkbox Group */}
      <View className="gap-4">
        <Text variant="h4">Checkbox Group</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Select your interests
          </Text>
          <View className="gap-3">
            <View className="flex-row items-center gap-3">
              <Checkbox
                checked={interests.technology}
                onCheckedChange={(checked) =>
                  setInterests((prev) => ({ ...prev, technology: checked }))
                }
              />
              <Label>Technology</Label>
            </View>
            <View className="flex-row items-center gap-3">
              <Checkbox
                checked={interests.design}
                onCheckedChange={(checked) =>
                  setInterests((prev) => ({ ...prev, design: checked }))
                }
              />
              <Label>Design</Label>
            </View>
            <View className="flex-row items-center gap-3">
              <Checkbox
                checked={interests.business}
                onCheckedChange={(checked) =>
                  setInterests((prev) => ({ ...prev, business: checked }))
                }
              />
              <Label>Business</Label>
            </View>
            <View className="flex-row items-center gap-3">
              <Checkbox
                checked={interests.marketing}
                onCheckedChange={(checked) =>
                  setInterests((prev) => ({ ...prev, marketing: checked }))
                }
              />
              <Label>Marketing</Label>
            </View>
            <View className="flex-row items-center gap-3">
              <Checkbox
                checked={interests.finance}
                onCheckedChange={(checked) =>
                  setInterests((prev) => ({ ...prev, finance: checked }))
                }
              />
              <Label>Finance</Label>
            </View>
          </View>
        </View>
      </View>

      {/* Terms and Conditions */}
      <View className="gap-4">
        <Text variant="h4">Terms and Conditions</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <View className="gap-3">
            <View className="flex-row items-start gap-3">
              <Checkbox
                checked={termsAccepted}
                onCheckedChange={setTermsAccepted}
                className="mt-1"
              />
              <View className="flex-1">
                <Label>I agree to the Terms of Service</Label>
                <Text className="mt-1 text-sm text-muted-foreground">
                  By checking this box, you agree to our terms of service and privacy policy.
                </Text>
              </View>
            </View>
            <View className="flex-row items-start gap-3">
              <Checkbox
                checked={newsletterSubscribed}
                onCheckedChange={setNewsletterSubscribed}
                className="mt-1"
              />
              <View className="flex-1">
                <Label>Subscribe to newsletter</Label>
                <Text className="mt-1 text-sm text-muted-foreground">
                  Receive updates about new features and product announcements.
                </Text>
              </View>
            </View>
            <View className="flex-row items-start gap-3">
              <Checkbox
                checked={requiredField}
                onCheckedChange={setRequiredField}
                className="mt-1"
                disabled
              />
              <View className="flex-1">
                <Label className="text-muted-foreground">Required field (disabled)</Label>
                <Text className="mt-1 text-sm text-muted-foreground">
                  This checkbox is required and cannot be unchecked.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Task List */}
      <View className="gap-4">
        <Text variant="h4">Task List</Text>
        <View className="gap-3">
          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Checkbox checked={task1} onCheckedChange={setTask1} />
            <View className="flex-1">
              <Label className="text-muted-foreground line-through">Review project proposal</Label>
            </View>
          </View>
          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Checkbox checked={task2} onCheckedChange={setTask2} />
            <View className="flex-1">
              <Label className="text-muted-foreground line-through">Schedule team meeting</Label>
            </View>
          </View>
          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Checkbox checked={task3} onCheckedChange={setTask3} />
            <View className="flex-1">
              <Label>Update documentation</Label>
              <Text className="text-sm text-muted-foreground">Due tomorrow</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Checkbox checked={task4} onCheckedChange={setTask4} />
            <View className="flex-1">
              <Label>Prepare presentation</Label>
              <Text className="text-sm text-muted-foreground">Due Friday</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Checkbox checked={task5} onCheckedChange={setTask5} disabled />
            <View className="flex-1">
              <Label className="text-muted-foreground">Code review (blocked)</Label>
              <Text className="text-sm text-muted-foreground">Waiting for dependencies</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
