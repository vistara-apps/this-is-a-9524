import { useState } from 'react'

export const useOpenAI = () => {
  const [loading, setLoading] = useState(false)

  const generateContent = async (prompt) => {
    setLoading(true)
    
    try {
      // Mock OpenAI API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay
      
      // Mock responses based on prompt content
      if (prompt.includes('state-specific') || prompt.includes('rights guide')) {
        return `**Your Legal Rights During Police Interactions:**

• **Right to Remain Silent**: You have the constitutional right to remain silent. You are not required to answer questions beyond providing identification when legally required.

• **Search and Seizure**: Police generally need a warrant or your consent to search your person, vehicle, or property. Clearly state "I do not consent to any searches."

• **Freedom of Movement**: Ask "Am I free to leave?" If yes, you can walk away. If no, you are being detained and should remain calm.

• **Recording Rights**: In public spaces, you have the right to record police interactions. Keep your device visible and announce you are recording.

• **Legal Representation**: If arrested, clearly state "I want a lawyer" and then remain silent until one arrives.

**Remember**: Stay calm, keep hands visible, follow lawful orders, and document everything you can safely document.`
      }
      
      if (prompt.includes('script') || prompt.includes('what to say')) {
        return prompt.includes('Spanish') 
          ? '"Oficial, voy a ejercer mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Estoy libre para irme? Quiero hablar con un abogado."'
          : '"Officer, I am going to exercise my right to remain silent. I do not consent to any searches. Am I free to leave? I want to speak with a lawyer."'
      }
      
      return 'Generated content based on your request. This is a mock response for demonstration purposes.'
      
    } catch (error) {
      console.error('Error generating content:', error)
      throw new Error('Failed to generate content')
    } finally {
      setLoading(false)
    }
  }

  return { generateContent, loading }
}