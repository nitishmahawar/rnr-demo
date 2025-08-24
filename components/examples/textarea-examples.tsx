import { Text } from '@/components/ui/text';
import { Textarea } from '@/components/ui/textarea';
import { View } from 'react-native';
import * as React from 'react';

export function TextareaExamples() {
  const [basicText, setBasicText] = React.useState('');
  const [feedbackText, setFeedbackText] = React.useState('');
  const [bioText, setBioText] = React.useState('');
  const [notesText, setNotesText] = React.useState('');
  const [descriptionText, setDescriptionText] = React.useState('');
  const [messageText, setMessageText] = React.useState('');

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Textarea Examples
      </Text>

      {/* Basic Textarea */}
      <View className="gap-4">
        <Text variant="h4">Basic Textarea</Text>
        <View className="gap-2">
          <Text className="text-sm font-medium">Basic Textarea</Text>
          <Textarea
            placeholder="Enter your text here..."
            value={basicText}
            onChangeText={setBasicText}
            numberOfLines={4}
          />
          <Text className="text-xs text-muted-foreground">{basicText.length} characters</Text>
        </View>
      </View>

      {/* Feedback Form */}
      <View className="gap-4">
        <Text variant="h4">Feedback Form</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Share Your Feedback
          </Text>

          <View className="gap-2">
            <Text className="text-sm font-medium">How was your experience?</Text>
            <Textarea
              placeholder="Tell us about your experience... What did you like? What could be improved?"
              value={feedbackText}
              onChangeText={setFeedbackText}
              numberOfLines={6}
            />
            <Text className="text-xs text-muted-foreground">
              {feedbackText.length} characters (minimum 50 required)
            </Text>
          </View>
        </View>
      </View>

      {/* Bio/Profile Textarea */}
      <View className="gap-4">
        <Text variant="h4">Profile Bio</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            About You
          </Text>

          <View className="gap-2">
            <Text className="text-sm font-medium">Bio</Text>
            <Textarea
              placeholder="Tell us about yourself... What's your background? What are your interests?"
              value={bioText}
              onChangeText={setBioText}
              numberOfLines={4}
            />
            <Text className="text-xs text-muted-foreground">{bioText.length}/500 characters</Text>
          </View>
        </View>
      </View>

      {/* Notes/Comments */}
      <View className="gap-4">
        <Text variant="h4">Notes & Comments</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium">Quick Notes</Text>
            <Textarea
              placeholder="Jot down your thoughts..."
              value={notesText}
              onChangeText={setNotesText}
              numberOfLines={3}
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Meeting Notes</Text>
            <Textarea
              placeholder="Key takeaways from the meeting..."
              value={descriptionText}
              onChangeText={setDescriptionText}
              numberOfLines={5}
            />
            <Text className="text-xs text-muted-foreground">
              {descriptionText.length} characters
            </Text>
          </View>
        </View>
      </View>

      {/* Contact Form */}
      <View className="gap-4">
        <Text variant="h4">Contact Form</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Get in Touch
          </Text>

          <View className="gap-2">
            <Text className="text-sm font-medium">Message</Text>
            <Textarea
              placeholder="How can we help you? Please provide as much detail as possible..."
              value={messageText}
              onChangeText={setMessageText}
              numberOfLines={6}
            />
            <Text className="text-xs text-muted-foreground">{messageText.length} characters</Text>
          </View>
        </View>
      </View>

      {/* Project Description */}
      <View className="gap-4">
        <Text variant="h4">Project Description</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Project Details
          </Text>

          <View className="gap-2">
            <Text className="text-sm font-medium">Project Overview</Text>
            <Textarea
              placeholder="Describe your project... What is the goal? What features are needed?"
              numberOfLines={5}
            />
            <Text className="text-xs text-muted-foreground">
              Provide a clear and detailed description to help others understand your project
            </Text>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Technical Requirements</Text>
            <Textarea
              placeholder="List any specific technical requirements, technologies, or constraints..."
              numberOfLines={4}
            />
          </View>
        </View>
      </View>

      {/* Bug Report */}
      <View className="gap-4">
        <Text variant="h4">Bug Report</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Report an Issue
          </Text>

          <View className="gap-2">
            <Text className="text-sm font-medium">Steps to Reproduce</Text>
            <Textarea
              placeholder="1. First, I did this... 2. Then, I clicked that... 3. Finally, this happened..."
              numberOfLines={4}
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Expected vs Actual Behavior</Text>
            <Textarea
              placeholder="What did you expect to happen? What actually happened instead?"
              numberOfLines={3}
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Additional Context</Text>
            <Textarea
              placeholder="Any additional information that might help us understand the issue..."
              numberOfLines={3}
            />
          </View>
        </View>
      </View>

      {/* Custom Styled Textareas */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Textareas</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium">Success State</Text>
            <Textarea
              placeholder="This textarea has a success state styling..."
              className="border-green-500 focus:border-green-600"
              numberOfLines={3}
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Error State</Text>
            <Textarea
              placeholder="This textarea has an error state styling..."
              className="border-red-500 focus:border-red-600"
              numberOfLines={3}
            />
            <Text className="text-xs text-red-600">This field is required</Text>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Readonly Textarea</Text>
            <Textarea
              placeholder="This is a readonly textarea..."
              editable={false}
              value="This content cannot be edited by the user."
              numberOfLines={2}
            />
          </View>
        </View>
      </View>
    </View>
  );
}
