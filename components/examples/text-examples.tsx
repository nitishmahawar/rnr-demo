import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function TextExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Text Examples
      </Text>

      {/* Heading Variants */}
      <View className="gap-4">
        <Text variant="h4">Heading Variants</Text>
        <View className="gap-4">
          <Text variant="h3">Heading 1 - Main Title</Text>
          <Text variant="h4">Heading 2 - Section Title</Text>
          <Text variant="h3">Heading 3 - Subsection Title</Text>
          <Text variant="h4">Heading 4 - Small Title</Text>
        </View>
      </View>

      {/* Text Variants */}
      <View className="gap-4">
        <Text variant="h4">Text Variants</Text>
        <View className="gap-4">
          <Text variant="p">
            Paragraph text - This is regular paragraph text with normal line height and spacing.
            It's designed for body content and provides good readability across different screen
            sizes.
          </Text>
          <Text variant="blockquote">
            "This is a blockquote. It's styled differently to highlight important quotes or
            excerpts. Blockquotes have a left border and italic styling to make them stand out from
            regular text."
          </Text>
          <Text variant="lead">
            Lead text - This variant is used for introductory or emphasized text. It has a larger
            size and is perfect for opening paragraphs or important announcements.
          </Text>
          <Text variant="large">Large text - Bigger than default but smaller than headings.</Text>
          <Text variant="small">
            Small text - Smaller than default, good for captions or footnotes.
          </Text>
          <Text variant="muted">Muted text - Less prominent, used for secondary information.</Text>
        </View>
      </View>

      {/* Code Text */}
      <View className="gap-4">
        <Text variant="h4">Code Text</Text>
        <View className="gap-4">
          <Text variant="p">
            You can display inline code like <Text variant="code">const example = "hello";</Text>{' '}
            within regular text.
          </Text>
          <View className="rounded-lg bg-muted p-4">
            <Text variant="code">
              {`function calculateSum(a, b) {
  return a + b;
}

const result = calculateSum(5, 10);
console.log(result); // Output: 15`}
            </Text>
          </View>
        </View>
      </View>

      {/* Text with Custom Styling */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Text</Text>
        <View className="gap-4">
          <Text variant="p" className="font-semibold text-blue-600">
            Blue semibold text with custom color.
          </Text>
          <Text variant="p" className="italic text-green-600">
            Green italic text with custom styling.
          </Text>
          <Text variant="p" className="text-red-600 underline">
            Red underlined text for emphasis.
          </Text>
          <Text variant="p" className="font-bold tracking-wider text-purple-600">
            Purple bold text with letter spacing.
          </Text>
        </View>
      </View>

      {/* Text Alignment */}
      <View className="gap-4">
        <Text variant="h4">Text Alignment</Text>
        <View className="gap-4">
          <View className="rounded-lg bg-muted p-4">
            <Text variant="p" className="text-left">
              Left aligned text - This text is aligned to the left side of the container. It's the
              default alignment for most content.
            </Text>
          </View>
          <View className="rounded-lg bg-muted p-4">
            <Text variant="p" className="">
              Center aligned text - This text is centered within its container. Perfect for titles
              and important announcements.
            </Text>
          </View>
          <View className="rounded-lg bg-muted p-4">
            <Text variant="p" className="text-right">
              Right aligned text - This text is aligned to the right side. Commonly used for dates,
              prices, or secondary information.
            </Text>
          </View>
        </View>
      </View>

      {/* Typography Scale */}
      <View className="gap-4">
        <Text variant="h4">Typography Scale</Text>
        <View className="gap-3">
          <Text variant="h3" className="text-4xl">
            h3 - 4xl (36px)
          </Text>
          <Text variant="h4" className="text-3xl">
            h4 - 3xl (30px)
          </Text>
          <Text variant="h3" className="text-2xl">
            H3 - 2xl (24px)
          </Text>
          <Text variant="h4" className="text-xl">
            H4 - xl (20px)
          </Text>
          <Text variant="p" className="text-lg">
            Paragraph Large - lg (18px)
          </Text>
          <Text variant="p" className="text-base">
            Paragraph Base - base (16px)
          </Text>
          <Text variant="small" className="text-sm">
            Small - sm (14px)
          </Text>
          <Text variant="muted" className="text-xs">
            Muted - xs (12px)
          </Text>
        </View>
      </View>

      {/* Text Colors */}
      <View className="gap-4">
        <Text variant="h4">Text Colors</Text>
        <View className="gap-3">
          <Text variant="p" className="text-foreground">
            Default foreground color
          </Text>
          <Text variant="p" className="text-muted-foreground">
            Muted foreground color
          </Text>
          <Text variant="p" className="text-primary">
            Primary color
          </Text>
          <Text variant="p" className="text-primary-foreground">
            Primary foreground color
          </Text>
          <Text variant="p" className="text-secondary">
            Secondary color
          </Text>
          <Text variant="p" className="text-secondary-foreground">
            Secondary foreground color
          </Text>
          <Text variant="p" className="text-destructive">
            Destructive color
          </Text>
          <Text variant="p" className="text-destructive-foreground">
            Destructive foreground color
          </Text>
        </View>
      </View>

      {/* Text in Context */}
      <View className="gap-4">
        <Text variant="h4">Text in Context</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <View className="gap-2">
            <Text variant="h3">Article Title</Text>
            <Text variant="lead">
              This is the lead paragraph that introduces the main topic of the article. It should be
              engaging and provide a summary of what's to come.
            </Text>
          </View>

          <View className="gap-4">
            <Text variant="h4">Section 1</Text>
            <Text variant="p">
              This is a regular paragraph that contains the main content of the article. It provides
              detailed information about the topic being discussed. The text should be
              well-structured and easy to read.
            </Text>

            <Text variant="blockquote">
              "This is a highlighted quote that emphasizes an important point or provides additional
              insight into the topic being discussed."
            </Text>

            <Text variant="p">
              Following the quote, we continue with more content. This demonstrates how different
              text variants can be used together to create a rich reading experience.
            </Text>
          </View>

          <View className="gap-2">
            <Text variant="h4">Code Example</Text>
            <View className="rounded-lg bg-muted p-4">
              <Text variant="code">
                {`const greeting = "Hello, World!";
console.log(greeting);
// Output: Hello, World!`}
              </Text>
            </View>
            <Text variant="small" className="text-muted-foreground">
              This simple example demonstrates basic JavaScript syntax.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
