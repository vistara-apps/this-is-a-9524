import { useState } from 'react'
import OpenAI from 'openai'

const openai = import.meta.env.VITE_OPENAI_API_KEY 
  ? new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      dangerouslyAllowBrowser: true // Note: In production, API calls should go through your backend
    })
  : null

export const useOpenAI = () => {
  const [loading, setLoading] = useState(false)

  const generateContent = async (prompt, options = {}) => {
    setLoading(true)
    
    try {
      if (!openai) {
        // Fallback to mock responses when OpenAI is not configured
        return await generateMockContent(prompt)
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a legal rights assistant for KnowMyRightsAI. Provide accurate, concise, and mobile-friendly legal information about police interactions. Always emphasize constitutional rights and de-escalation. Format responses with bullet points and clear sections. Keep responses under 300 words unless specifically requested otherwise.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: options.maxTokens || 500,
        temperature: options.temperature || 0.3,
      })

      return completion.choices[0]?.message?.content || 'Unable to generate content at this time.'
      
    } catch (error) {
      console.error('Error generating content:', error)
      
      // Fallback to mock content on API error
      if (error.code === 'insufficient_quota' || error.status === 429) {
        console.warn('OpenAI quota exceeded, falling back to mock content')
        return await generateMockContent(prompt)
      }
      
      throw new Error('Failed to generate content. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const generateStateGuide = async (stateName) => {
    const prompt = `Generate a comprehensive but concise legal rights guide for police interactions specific to ${stateName}. Include state-specific laws, recording rights, search and seizure rules, and any unique statutes. Format with clear bullet points and sections. Keep it mobile-friendly and under 250 words.`
    
    return await generateContent(prompt, { maxTokens: 400 })
  }

  const generateScript = async (language = 'english', stateName = null) => {
    const stateContext = stateName ? ` in ${stateName}` : ''
    const prompt = language === 'spanish' 
      ? `Generate a polite but firm script in Spanish for asserting constitutional rights during a police interaction${stateContext}. Include: right to remain silent, no consent to searches, asking if free to leave, and requesting a lawyer. Keep it concise and easy to remember under stress.`
      : `Generate a polite but firm script in English for asserting constitutional rights during a police interaction${stateContext}. Include: right to remain silent, no consent to searches, asking if free to leave, and requesting a lawyer. Keep it concise and easy to remember under stress.`
    
    return await generateContent(prompt, { maxTokens: 200 })
  }

  return { 
    generateContent, 
    generateStateGuide, 
    generateScript, 
    loading 
  }
}

// Mock content generator for fallback
async function generateMockContent(prompt) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  if (prompt.includes('state-specific') || prompt.includes('rights guide') || prompt.includes('California') || prompt.includes('Texas') || prompt.includes('New York')) {
    return `**Your Legal Rights During Police Interactions:**

• **Right to Remain Silent**: You have the constitutional right to remain silent. You are not required to answer questions beyond providing identification when legally required.

• **Search and Seizure**: Police generally need a warrant or your consent to search your person, vehicle, or property. Clearly state "I do not consent to any searches."

• **Freedom of Movement**: Ask "Am I free to leave?" If yes, you can walk away. If no, you are being detained and should remain calm.

• **Recording Rights**: In public spaces, you have the right to record police interactions. Keep your device visible and announce you are recording.

• **Legal Representation**: If arrested, clearly state "I want a lawyer" and then remain silent until one arrives.

**Remember**: Stay calm, keep hands visible, follow lawful orders, and document everything you can safely document.`
  }
  
  if (prompt.includes('script') || prompt.includes('what to say')) {
    return prompt.includes('Spanish') || prompt.includes('spanish')
      ? '"Oficial, voy a ejercer mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Estoy libre para irme? Quiero hablar con un abogado."'
      : '"Officer, I am going to exercise my right to remain silent. I do not consent to any searches. Am I free to leave? I want to speak with a lawyer."'
  }
  
  return 'Generated content based on your request. This is a demonstration response while the AI service is being configured.'
}
