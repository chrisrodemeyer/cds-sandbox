import { useState } from 'react'
import { Button } from '@coinbase/cds-web/button'
import { Text } from '@coinbase/cds-web/text'
import { VStack, HStack } from '@coinbase/cds-web/layout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <VStack gap={4} padding={6} align="center">
      <Text variant="headline" as="h1">
        CDS Sandbox
      </Text>
      <Text variant="body" color="secondary">
        A playground for experimenting with Coinbase Design System components
      </Text>
      <HStack gap={2}>
        <Button variant="secondary" onPress={() => setCount(c => c - 1)}>
          Decrease
        </Button>
        <Button variant="primary" onPress={() => setCount(c => c + 1)}>
          Increase
        </Button>
      </HStack>
      <Text variant="title3">Count: {count}</Text>
    </VStack>
  )
}

export default App
